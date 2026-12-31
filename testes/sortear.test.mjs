import assert from 'node:assert/strict';
import test from 'node:test';
import { OLHARES, embaralhar, sortear } from '../ferramentas/sortear.mjs';

test('cada olhar avalia os outros três e nunca a si mesmo', () => {
  for (let i = 0; i < 200; i += 1)
    for (const [quem, respostas] of Object.entries(sortear())) {
      assert.deepEqual(Object.keys(respostas), ['A', 'B', 'C']);
      assert.deepEqual(
        Object.values(respostas).sort(),
        OLHARES.filter((olhar) => olhar !== quem).sort(),
      );
    }
});

test('todas as ordens aparecem', () => {
  const vistas = new Set();
  for (let i = 0; i < 500; i += 1) vistas.add(embaralhar(['x', 'y', 'z']).join(''));
  assert.equal(vistas.size, 6);
});

test('funciona quando um agente faltou', () => {
  const resultado = sortear(['usuario', 'executor', 'critico']);
  assert.deepEqual(Object.values(resultado.usuario).sort(), ['critico', 'executor']);
  assert.equal(resultado.riscos, undefined);
});

test('recusa olhar repetido, desconhecido ou sozinho', () => {
  assert.throws(() => sortear(['usuario', 'usuario']), /repetido/);
  assert.throws(() => sortear(['usuario', 'vizinho']), /desconhecido/);
  assert.throws(() => sortear(['usuario']), /pelo menos dois/);
});

test('não mexe na lista recebida', () => {
  const lista = ['x', 'y', 'z'];
  embaralhar(lista);
  assert.deepEqual(lista, ['x', 'y', 'z']);
});
