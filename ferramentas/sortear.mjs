// Sorteia, para cada olhar, quem é a Resposta A, B e C na avaliação.
// Uso: node ferramentas/sortear.mjs [olhares que responderam]
import { randomInt } from 'node:crypto';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const OLHARES = ['usuario', 'executor', 'riscos', 'critico'];

export function embaralhar(lista, sorteio = randomInt) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = sorteio(i + 1);
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export function sortear(olhares = OLHARES, sorteio = randomInt) {
  if (new Set(olhares).size !== olhares.length) throw new Error('Há um olhar repetido.');
  const estranho = olhares.find((olhar) => !OLHARES.includes(olhar));
  if (estranho) throw new Error(`Olhar desconhecido: ${estranho}. Use: ${OLHARES.join(', ')}.`);
  if (olhares.length < 2) throw new Error('São precisos pelo menos dois olhares para avaliar.');
  return Object.fromEntries(
    olhares.map((quem) => {
      const outros = embaralhar(
        olhares.filter((olhar) => olhar !== quem),
        sorteio,
      );
      return [quem, Object.fromEntries(outros.map((olhar, i) => ['ABC'[i], olhar]))];
    }),
  );
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const pedidos = process.argv.slice(2);
  try {
    for (const [quem, respostas] of Object.entries(sortear(pedidos.length ? pedidos : OLHARES))) {
      const linha = Object.entries(respostas).map(([letra, olhar]) => `${letra} = ${olhar}`);
      console.log(`${quem} avalia: ${linha.join(', ')}`);
    }
  } catch (erro) {
    console.error(erro.message);
    process.exitCode = 1;
  }
}
