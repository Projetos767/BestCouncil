// Defeitos que o próprio conselho achou na skill. Cada teste impede que um deles volte.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const ler = (arquivo) => readFileSync(join(RAIZ, arquivo), 'utf8').replaceAll('\r\n', '\n');

/** O texto corrido de uma seção, até o próximo título do mesmo nível. */
function secao(arquivo, titulo) {
  const parte = `\n${ler(arquivo)}`.split(`\n## ${titulo}`)[1];
  assert.ok(parte, `${arquivo}: falta a seção "${titulo}"`);
  return parte.split('\n## ')[0].replace(/\s+/g, ' ');
}

const blocos = (texto, lingua) =>
  [...texto.matchAll(new RegExp(`\`\`\`${lingua}\\n([\\s\\S]*?)\`\`\``, 'g'))].map((a) => a[1]);

test('a skill só muda os próprios arquivos com um sim do dono', () => {
  const aprender = secao('SKILL.md', 'Aprender');
  assert.match(aprender, /nunca se muda sozinha/);
  assert.match(aprender, /Sem um sim do dono/);
  assert.doesNotMatch(aprender, /O dono pediu para esta skill melhorar/);
});

test('quem só instalou a skill não faz commit nem envia', () => {
  assert.match(secao('SKILL.md', 'Aprender'), /só instalou.*não mude os arquivos/);
  assert.match(secao('README.md', 'Atualizar'), /com o seu sim/);
});

test('cada agente diz se viu mensagens do dono fora do resumo', () => {
  assert.match(secao('SKILL.md', '1. Opinar'), /O que vi fora do resumo/);
  assert.match(secao('guias/2-opinar.md', 'O texto de cada agente'), /O que vi fora do resumo/);
  assert.doesNotMatch(ler('SKILL.md').replace(/\s+/g, ' '), /agentes não ficam sabendo/);
  assert.match(secao('README.md', 'Bom saber'), /podem ver mais que o resumo/);
});

test('instalar e atualizar têm comando próprio para o PowerShell, sem "~"', () => {
  const comandos = blocos(ler('README.md'), 'powershell');
  assert.ok(comandos.some((c) => /^git clone /.test(c)));
  assert.ok(comandos.some((c) => /^git -C "\$HOME\\[^"]+" pull$/m.test(c)));
  for (const comando of comandos) assert.doesNotMatch(comando, /~/);
});

test('o sorteio do SKILL.md funciona com qualquer pasta aberta', () => {
  const caminho = /`node "([^"`]*sortear\.mjs)"`/.exec(ler('SKILL.md'))?.[1];
  assert.ok(caminho, 'falta o comando do sorteio, com o caminho entre aspas');
  const saida = execFileSync(process.execPath, [caminho.replace('${CLAUDE_SKILL_DIR}', RAIZ)], {
    cwd: tmpdir(),
    encoding: 'utf8',
  });
  assert.equal(saida.match(/avalia: A = /g)?.length, 4);
});

test('o tipo dos agentes é fixo, e "só opina" não é vendido como trava', () => {
  assert.match(secao('SKILL.md', '1. Opinar'), /`general-purpose`/);
  assert.match(secao('SKILL.md', 'Regras'), /um pedido, não uma trava/);
  assert.match(secao('README.md', 'Bom saber'), /um pedido, não uma trava/);
});

test('resultado: tem saída sem nota e sem o claude-mem', () => {
  const resultado = secao('guias/5-memoria.md', '`/conselho resultado:');
  assert.match(resultado, /Sem nota/);
  assert.match(resultado, /Sem o claude-mem/);
});
