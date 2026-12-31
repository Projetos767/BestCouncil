# Avaliar

A avaliação serve para achar erro e fato esquecido. Ela não serve para chegar a um acordo: agentes
de IA podem trocar uma resposta certa por uma errada só para concordar com o grupo.

## Preparar as respostas

1. **Sorteie.** Na pasta da skill:

   ```bash
   node ferramentas/sortear.mjs
   ```

   Ele diz, para cada olhar, quem é a Resposta A, B e C. Se um agente faltou, passe os que restaram:
   `node ferramentas/sortear.mjs usuario executor critico`. Guarde a lista e não a mostre a eles.

2. **Iguale a aparência.** Texto corrido, sem negrito, títulos ou listas, com tamanho parecido. IAs
   que avaliam textos dão nota melhor ao mais enfeitado.
3. **Tire o autor.** Troque "como usuário, eu..." por "quem usa...". Mantenha links e arquivos.
4. **Não conserte.** Se o argumento é fraco, ele chega fraco.

## O texto de cada avaliação

```text
Estas são três respostas de outros conselheiros à mesma decisão. A ordem foi sorteada.

RESPOSTA A
<...>
RESPOSTA B
<...>
RESPOSTA C
<...>

<a resposta do dono sobre uma suposição, se houve>

Em até 200 palavras:
1. De cada resposta, o ponto mais forte e o erro ou a lacuna mais séria. Confira os links que pesam.
2. Qual fato importante aparece em uma resposta só?
3. Qual das três é a melhor e por quê?
4. Você mudou de opinião? Se sim, qual fato ou argumento novo causou isso?

Concordar não é o objetivo. Se você está sozinho e tem um bom motivo, mantenha e explique. "Os outros
três pensam assim" não é motivo para mudar. Não tente adivinhar quem escreveu cada resposta.
```

Se precisar abrir agentes novos, inclua o resumo e repita o olhar de cada um. Sem isso, os quatro
avaliam do mesmo jeito.

## Ler as avaliações

| O que aconteceu                                | O que fazer                                                     |
| ---------------------------------------------- | --------------------------------------------------------------- |
| Alguém mudou por um fato conferido             | Mudança boa. O fato entra na resposta                           |
| Alguém mudou sem dizer o fato                  | Conte a primeira opinião, não a segunda                         |
| Três contra um                                 | Leia o um com mais cuidado, não com menos                       |
| Um fato importante apareceu em uma resposta só | Confira você mesmo antes de juntar                              |
| Os quatro concordam                            | Procure o que nenhum conferiu. Concordância não é prova         |
| Acharam erro em um fato que decide a questão   | Confira na fonte. Se caiu, a recomendação que dependia dele cai |

Uma rodada basta. Repetir a discussão custa mais e tende a aproximar as opiniões, não a melhorá-las.
