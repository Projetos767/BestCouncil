# Preparar

O resumo decide a qualidade do conselho. Quatro agentes com um resumo ruim dão quatro respostas
ruins, e bem escritas.

## Vale um conselho?

| Pergunta                                          | Se sim                                      |
| ------------------------------------------------- | ------------------------------------------- |
| Existe uma resposta certa que dá para consultar?  | Consulte e responda, sem conselho           |
| Dá para testar em poucos dias e desfazer?         | Sugira o teste, sem conselho                |
| O pedido é criar ou resumir algo?                 | Faça o trabalho, sem conselho               |
| É uma previsão que ninguém aqui controla?         | Ajude a achar a decisão que existe por trás |
| Errar sai barato, mas há mais de um lado?         | Modo rápido                                 |
| Errar sai caro, dura muito ou não dá para voltar? | Conselho completo                           |

"O concorrente vai baixar o preço?" não é uma decisão. "O que faço com o meu preço se ele baixar?" é.

## Tirar a torcida

A IA tende a concordar com quem pergunta. Quanto mais o pedido mostra a resposta desejada, menos o
conselho vale.

| O dono escreveu                                        | O resumo diz                                               |
| ------------------------------------------------------ | ---------------------------------------------------------- |
| "Vou largar o emprego para abrir a loja, faz sentido?" | Sair agora, sair depois de um marco, ou manter os dois?    |
| "Meu sócio quer dar desconto, acho errado"             | Dar desconto, não dar, ou dar com um limite?               |
| "Todo mundo pede essa função, né?"                     | Fazer esta função agora, depois ou nunca? Quantos pediram? |

A preferência do dono não some: ela volta no fim, junto com o argumento mais forte contra ela.

## O que procurar no projeto

Leia nesta ordem e pare quando tiver o suficiente:

1. o que o projeto é e para quem (README, página, descrição);
2. os limites que o dono já escreveu (instruções, regras, contratos, orçamento);
3. os números que existem de verdade (uso, vendas, custo, prazo), com a data deles;
4. o que já foi tentado e o que aconteceu.

Um número sem data ou sem origem entra como "o dono acha que", não como fato.

## A pergunta única

Escolha a que mais mudaria a resposta. Boas candidatas:

- quanto dá para perder sem quebrar;
- até quando precisa decidir, e o que acontece se não decidir;
- o que contaria como dar certo daqui a seis meses;
- quem mais precisa concordar.

Se nenhuma mudaria a recomendação, não pergunte.

## Modelo do resumo

```text
Decisão: <pergunta neutra>. Prazo: <data ou "sem prazo">.
Opções: 1) <...> 2) <...> 3) não fazer nada agora.
O que existe hoje: <fatos, com data>.
Limites: <dinheiro, tempo, pessoas, regras>.
Dar certo é: <algo que dá para medir ou ver>.
Voltar atrás: <dá ou não, e quanto custa>.
Ninguém sabe ainda: <o que falta>.
```

## Antes de disparar

- [ ] Alguém de fora entenderia o resumo sem a conversa?
- [ ] "Não fazer nada agora" está entre as opções?
- [ ] Dá para adivinhar o que o dono quer ouvir? Se der, reescreva.
- [ ] Sobrou algum nome, contato, dado de cliente, de saúde ou de lugar? Tire.
