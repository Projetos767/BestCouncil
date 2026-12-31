import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { conferir } from '../ferramentas/conferir.mjs';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** Copia o projeto, estraga um arquivo e devolve o que o verificador achou. */
function estragar(arquivo, mudar) {
  const pasta = mkdtempSync(join(tmpdir(), 'conselho-'));
  try {
    cpSync(RAIZ, pasta, { recursive: true, filter: (origem) => basename(origem) !== '.git' });
    const caminho = join(pasta, arquivo);
    let antes = '';
    try {
      antes = readFileSync(caminho, 'utf8').replaceAll('\r\n', '\n');
    } catch {
      // arquivo novo
    }
    const depois = mudar(antes);
    assert.notEqual(depois, antes, 'o teste não mudou nada');
    writeFileSync(caminho, depois);
    return conferir(pasta).join('\n');
  } finally {
    rmSync(pasta, { recursive: true, force: true });
  }
}

test('o projeto como está passa', () => {
  assert.deepEqual(conferir(RAIZ), []);
});

const CASOS = [
  [
    'o conselho rodar sozinho',
    'SKILL.md',
    (t) => t.replace('disable-model-invocation: true\n', ''),
    /só pode rodar/,
  ],
  [
    'sumir a regra dos quatro agentes',
    'SKILL.md',
    (t) => t.replace('Exatamente quatro', 'Alguns'),
    /quatro agentes/,
  ],
  [
    'faltar um olhar',
    'SKILL.md',
    (t) => t.replace(/^\| \*\*Riscos.*\n/m, ''),
    /quatro olhares, e tem 3/,
  ],
  ['a skill inchar', 'SKILL.md', (t) => t + 'mais uma linha\n'.repeat(100), /máximo 260/],
  [
    'passar de 15 aprendizados',
    'SKILL.md',
    (t) => t + '- 2027-01-01: lição.\n'.repeat(15),
    /aprendizados/,
  ],
  ['link quebrado', 'README.md', (t) => `${t}\n[x](guias/nao-existe.md)\n`, /link quebrado/],
  ['guia que ninguém liga', 'guias/perdido.md', () => '# Perdido\n', /nenhum arquivo leva/],
  [
    'tipo sem uma seção',
    'tipos/preco.md',
    (t) => t.replace('## Sinais para rever', '## Fim'),
    /Sinais para rever/,
  ],
  [
    'exemplo que parece real',
    'exemplos/rapido.md',
    (t) => t.replace('fictício', 'real'),
    /fictício/,
  ],
  ['e-mail', 'README.md', (t) => `${t}\nfulano@exemplo.com\n`, /e-mail/],
  ['pasta pessoal', 'README.md', (t) => `${t}\nC:\\Users\\fulano\\x\n`, /pasta pessoal/],
  ['chave', 'README.md', (t) => `${t}\nghp_${'a'.repeat(36)}\n`, /chave ou token/],
];

for (const [nome, arquivo, mudar, esperado] of CASOS)
  test(`acusa: ${nome}`, () => assert.match(estragar(arquivo, mudar), esperado));

test('aceita o e-mail sem identificação do GitHub', () => {
  const achados = estragar('README.md', (t) => `${t}\n1+a@users.noreply.github.com\n`);
  assert.equal(achados, '');
});
