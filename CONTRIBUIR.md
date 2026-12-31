# Contribuir

Conte uma dor, um erro ou uma ideia em
[Issues](https://github.com/Projetos767/BestCouncil/issues). O repositório é público: troque nomes,
clientes e valores por termos gerais.

## Onde cada coisa mora

| Mudança                         | Lugar                                               |
| ------------------------------- | --------------------------------------------------- |
| Regra que vale em todo conselho | [SKILL.md](SKILL.md), que é lido inteiro a cada uso |
| Detalhe de um passo             | `guias/`                                            |
| Pergunta de um tipo de decisão  | `tipos/`                                            |
| Relato ou estudo, com link      | `pesquisa/`                                         |
| O que mudou e quando            | [MUDANCAS.md](MUDANCAS.md)                          |

Uma regra mora em um lugar só. Repetir em dois é o começo de uma contradição.

## Estudo ou relato novo

Ponha o link, diga o que foi lido (tudo, só o resumo, só a notícia) e o limite. Número que você não
viu na fonte fica de fora.

## Antes de enviar

```bash
node ferramentas/conferir.mjs
node --test "testes/*.test.mjs"
```

O primeiro confere links, seções, tamanho e dados pessoais. Precisa do Node 22 ou mais novo.
