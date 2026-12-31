# Memória

Sem registro, todo mundo lembra que "já sabia". As notas existem para comparar o que o conselho
previu com o que aconteceu, e melhorar a skill com isso.

## Notas

Sempre com `project: "BestCouncil"`. Nada de nome, cliente, saúde, lugar ou valor que identifique
alguém: escreva "uma loja pequena", não o nome dela.

**Decisão**

```text
Título: Decisão <data>: <a decisão em termos gerais>
Tipo de projeto: <...>. Modo: <completo | rápido>.
Recomendação: <...>. Confiança: <...>.
O dono já preferia: <sim, a mesma | sim, outra | não disse>.
Previsões: Usuário = <...>; Executor = <...>; Riscos = <...>; Crítico = <...>.
Discordância: <...>.
Rever quando: <sinal ou data>.
```

**Resultado**

```text
Título: Resultado <data>: <a mesma decisão>
O dono fez: <o que decidiu de verdade>.
Aconteceu: <...>.
Acertou: <olhar e o quê>. Errou: <olhar e o quê>. Ninguém viu: <...>.
```

**Lição**

```text
Título: Lição <data>: <uma frase>
O que houve: <...>. O que mudar: <regra e arquivo>.
```

## `/conselho resultado: <o que aconteceu>`

1. Ache a nota da decisão. Se houver mais de uma possível, pergunte qual. Sem nota, peça ao dono a
   decisão, a data e o que ele lembrar da recomendação e dos alertas. Não complete o que faltar.
2. Compare o que aconteceu com cada previsão e grave o resultado. Sem o claude-mem, mostre-o no modelo
   acima, para o dono guardar onde quiser.
3. Separe sorte de acerto: uma decisão boa pode terminar mal, e uma ruim pode dar certo. Pergunte se,
   com o que se sabia no dia, a escolha era razoável.
4. Se surgiu uma lição que serve a qualquer projeto, siga "Aprender" no [SKILL.md](../SKILL.md).

## `/conselho revisar: <a decisão>`

1. Ache a nota e o "Rever quando". Sem nota, peça ao dono a decisão, a data e o motivo.
2. Pergunte ou confira no projeto o que mudou desde então.
3. Responda em poucas linhas: **manter**, **ajustar** ou **levar de novo ao conselho**. A última só se
   houver um fato novo, e quem chama é o dono.

## O que as notas ensinam com o tempo

Com cinco ou mais resultados guardados, procure:

- um olhar que erra sempre para o mesmo lado: ajuste a pergunta dele;
- "confiança alta" que falha tanto quanto a média: a régua está frouxa;
- o mesmo item em "Ninguém viu" mais de uma vez: falta uma pergunta em `guias/` ou `tipos/`;
- recomendações quase sempre iguais ao que o dono já queria: a torcida está vazando para o resumo.

Com menos de cinco, é cedo para concluir. Anote e espere.
