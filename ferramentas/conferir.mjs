// Confere se o projeto está inteiro e sem dados pessoais antes de enviar.
// Uso: node ferramentas/conferir.mjs
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_LINHAS_SKILL = 260;
const MAX_DESCRICAO = 1024;
const MAX_APRENDIZADOS = 15;
const IGNORAR = new Set(['.git', 'node_modules']);
const TEXTO = new Set(['.md', '.mjs', '.yml', '.json', '.txt']);

const TITULOS_TIPO = [
  'Perguntas que mudam a resposta',
  'Onde costuma dar errado',
  'O que cada olhar confere',
  'Teste barato antes de decidir',
  'Sinais para rever',
];

const PRIVADOS = [
  ['e-mail', /[\w.+-]+@(?!users\.noreply\.github\.com)[\w-]+\.[a-z]{2,}/i],
  ['pasta pessoal', /(?:[A-Z]:[\\/]Users[\\/]|\/(?:home|Users)\/|\/c\/Users\/)\w+/i],
  [
    'chave ou token',
    /\b(?:sk-[\w-]{16,}|gh[pousr]_\w{20,}|github_pat_\w{20,}|AKIA[0-9A-Z]{16}|eyJ[\w-]{20,})/,
  ],
  ['telefone', /\(\d{2}\)\s?9?\d{4}-\d{4}/],
  ['CPF', /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/],
];

function listar(pasta) {
  return readdirSync(pasta).flatMap((nome) => {
    if (IGNORAR.has(nome)) return [];
    const caminho = join(pasta, nome);
    return statSync(caminho).isDirectory() ? listar(caminho) : [caminho];
  });
}

const semCodigo = (texto) => texto.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');

function linksLocais(texto) {
  return [...semCodigo(texto).matchAll(/\]\(([^)\s]+)\)/g)]
    .map((achado) => achado[1])
    .filter((destino) => !/^(?:[a-z]+:|#)/i.test(destino))
    .map((destino) => destino.split('#')[0]);
}

function conferirSkill(texto, erros) {
  const cabecalho = /^---\n([\s\S]*?)\n---\n/.exec(texto)?.[1];
  if (!cabecalho) {
    erros.push('SKILL.md: falta o cabeçalho.');
    return;
  }
  const campo = (nome) => new RegExp(`^${nome}: (.+)$`, 'm').exec(cabecalho)?.[1] ?? '';
  if (campo('name') !== 'conselho') erros.push('SKILL.md: o nome precisa ser "conselho".');
  if (!campo('description')) erros.push('SKILL.md: falta a descrição.');
  if (campo('description').length > MAX_DESCRICAO) erros.push('SKILL.md: descrição longa demais.');
  if (campo('disable-model-invocation') !== 'true')
    erros.push('SKILL.md: o conselho só pode rodar quando o dono chama.');
  if (!texto.includes('**Exatamente quatro agentes.**'))
    erros.push('SKILL.md: falta a regra dos quatro agentes.');

  const olhares = [...texto.matchAll(/^\| \*\*(Usuário|Executor|Riscos|Crítico)/gm)].map(
    (a) => a[1],
  );
  if (olhares.length !== 4 || new Set(olhares).size !== 4)
    erros.push(`SKILL.md: a tabela precisa dos quatro olhares, e tem ${olhares.length}.`);

  const linhas = texto.trimEnd().split('\n').length;
  if (linhas > MAX_LINHAS_SKILL)
    erros.push(
      `SKILL.md: ${linhas} linhas (máximo ${MAX_LINHAS_SKILL}). Leve o detalhe para um guia.`,
    );

  const aprendizados =
    (texto.split('### Aprendizados')[1] ?? '').match(/^- \d{4}-\d{2}-\d{2}:/gm) ?? [];
  if (aprendizados.length > MAX_APRENDIZADOS)
    erros.push(`SKILL.md: ${aprendizados.length} aprendizados (máximo ${MAX_APRENDIZADOS}).`);
}

export function conferir(raiz) {
  const erros = [];
  const arquivos = listar(raiz);
  const nome = (arquivo) => relative(raiz, arquivo).replaceAll('\\', '/');
  const ler = (arquivo) => readFileSync(arquivo, 'utf8').replaceAll('\r\n', '\n');

  if (!existsSync(join(raiz, 'SKILL.md'))) return ['Falta o SKILL.md.'];
  conferirSkill(ler(join(raiz, 'SKILL.md')), erros);

  const ligados = new Map();
  for (const arquivo of arquivos.filter((a) => extname(a) === '.md')) {
    const destinos = linksLocais(ler(arquivo)).map((destino) => resolve(dirname(arquivo), destino));
    ligados.set(resolve(arquivo), destinos);
    for (const destino of destinos)
      if (!existsSync(destino))
        erros.push(`${nome(arquivo)}: link quebrado para ${nome(destino)}.`);
  }

  // Um guia que ninguém liga nunca é lido.
  const alcancados = new Set();
  const fila = ['SKILL.md', 'README.md'].map((a) => resolve(raiz, a));
  while (fila.length) {
    const atual = fila.pop();
    if (alcancados.has(atual)) continue;
    alcancados.add(atual);
    fila.push(...(ligados.get(atual) ?? []));
  }
  for (const arquivo of ligados.keys())
    if (!alcancados.has(arquivo)) erros.push(`${nome(arquivo)}: nenhum arquivo leva até ele.`);

  for (const arquivo of arquivos) {
    const caminho = nome(arquivo);
    if (!TEXTO.has(extname(arquivo))) continue;
    const texto = ler(arquivo);
    if (/^tipos\/.+\.md$/.test(caminho))
      for (const titulo of TITULOS_TIPO)
        if (!texto.includes(`\n## ${titulo}\n`)) erros.push(`${caminho}: falta "${titulo}".`);
    if (/^exemplos\/.+\.md$/.test(caminho) && !/fictícios?\./i.test(texto))
      erros.push(`${caminho}: precisa dizer que é fictício.`);
    // Os testes têm dados falsos de propósito.
    if (caminho.startsWith('testes/')) continue;
    for (const [tipo, padrao] of PRIVADOS)
      if (padrao.test(texto))
        erros.push(`${caminho}: parece ter ${tipo}. O repositório é público.`);
  }
  return erros;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const erros = conferir(resolve(dirname(fileURLToPath(import.meta.url)), '..'));
  for (const erro of erros) console.error(`- ${erro}`);
  console.log(erros.length ? `${erros.length} problema(s).` : 'Tudo certo.');
  process.exitCode = erros.length ? 1 : 0;
}
