# O que os estudos mostram

Lidos em 2026-12-31. Na maioria, foi lido o **resumo**, não o artigo inteiro. "Pré-publicação" quer
dizer que a página lida é do arXiv, que não revisa os artigos antes de publicar.

## Vários agentes ajudam?

| Estudo                                                                | O que encontrou                                                                                              | Limite                                               |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| [Zhang e outros, 2025](https://arxiv.org/abs/2502.08788)              | Em 9 testes, debates entre agentes muitas vezes não superam um agente só. Misturar modelos diferentes ajudou | Resumo, pré-publicação                               |
| [Yang e outros, 2025](https://arxiv.org/abs/2505.22960)               | Em matemática, o debate traz pouca vantagem, maior em problemas difíceis                                     | Resumo, pré-publicação                               |
| [Du e outros, 2023](https://arxiv.org/abs/2305.14325)                 | O debate melhorou raciocínio e acerto de fatos                                                               | Resumo, pré-publicação; um dos primeiros             |
| [Khan e outros, 2024](https://arxiv.org/abs/2402.06782)               | Ver dois lados argumentarem ajudou quem não sabia: pessoas acertaram 88%, contra 60% sem debate              | Resumo, pré-publicação; perguntas com resposta certa |
| [agent-council, 2026](https://github.com/yogirk/agent-council/pull/2) | O conselho levantou cerca do dobro de pontos que um agente só (53% contra 27%)                               | Três testes feitos pelo próprio autor                |

**Leitura honesta:** um conselho do mesmo modelo não garante uma decisão melhor. O ganho mais provável
é ver mais lados e mais riscos. Por isso a skill mostra a discordância e não promete acerto.

## Por que a conversa entre agentes falha

| Estudo                                                     | O que encontrou                                                                                                       | Limite                 |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| [Wynn e outros, 2025](https://arxiv.org/abs/2509.05396)    | Agentes trocam respostas certas por erradas ao ler os colegas, preferindo concordar                                   | Resumo, pré-publicação |
| [Mansuri e outros, 2026](https://arxiv.org/abs/2609.38324) | A conversa só corrige uma maioria errada se poucos esconderem a discordância. Pedir que não escondam aumentou o ganho | Resumo, pré-publicação |
| [Li e outros, 2025](https://arxiv.org/abs/2505.11556)      | Com os fatos espalhados entre os agentes, 30,1% de acerto; um agente com tudo, 80,7%. Um roteiro de conversa melhorou | Resumo, pré-publicação |
| [Huang e outros, 2023](https://arxiv.org/abs/2310.01798)   | Sem informação de fora, a IA tem dificuldade de corrigir o próprio raciocínio e às vezes piora                        | Resumo, pré-publicação |

## Avaliar e juntar

| Estudo                                                     | O que encontrou                                                                                          | Limite                                |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| [Soumik, 2026](https://arxiv.org/abs/2604.23178)           | Avaliadores de IA preferem texto enfeitado a texto corrido. A ordem das respostas pesou bem menos        | Resumo, pré-publicação                |
| [Wataoka e outros, 2024](https://arxiv.org/abs/2410.21819) | O GPT-4 favoreceu os próprios textos, talvez por preferir o que lhe é familiar                           | Resumo, pré-publicação; modelo antigo |
| [Wu e Wang, 2026](https://arxiv.org/abs/2604.02923)        | Quem escreve o texto final vai melhor com os rascunhos e uma lista de afirmações do que só com um resumo | Resumo, pré-publicação                |

## Personagens

| Estudo                                                                                                 | O que encontrou                                                                                              | Limite                                          |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| [Zheng e outros, 2023](https://arxiv.org/abs/2311.10054)                                               | Dar um personagem não melhorou o acerto em 2.410 perguntas de fatos                                          | Resumo, pré-publicação                          |
| [Wharton, 2025](https://gail.wharton.upenn.edu/research-and-insights/playing-pretend-expert-personas/) | "Você é um especialista" não aumentou o acerto de forma confiável                                            | Página do relatório; provas de múltipla escolha |
| [Araujo e outros, 2025](https://arxiv.org/abs/2508.19764)                                              | Especialista ajuda ou não muda; detalhes sem relação com a tarefa derrubaram o acerto em até quase 30 pontos | Resumo, pré-publicação                          |
| [Xiao e outros, 2026](https://arxiv.org/abs/2605.29420)                                                | Papéis dão mais profundidade e menos clareza, e vão melhor em perguntas de conselho                          | Resumo, pré-publicação                          |

## Concordar com quem pergunta

| Estudo                                                                                                                 | O que encontrou                                                                                                                       | Limite                       |
| ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| [Sharma e outros, 2023](https://arxiv.org/abs/2310.13548)                                                              | Cinco assistentes concordaram com a pessoa mesmo quando ela estava errada                                                             | Resumo, pré-publicação       |
| [Cheng e outros, 2025](https://arxiv.org/abs/2505.13995)                                                               | Em pedidos de conselho, a IA protegeu a imagem da pessoa 45 pontos a mais que humanos. Em 48% dos conflitos, deu razão aos dois lados | Resumo, pré-publicação       |
| [Estudo na Science, 2026](https://fortune.com/2026/03/29/ai-sycophantic-bad-advice-emerging-research-science-journal/) | 11 IAs aprovaram as ações das pessoas 49% mais que humanos. Mudar só o tom não resolveu                                               | Lida a notícia, não o estudo |

## Decisões entre pessoas

| Estudo                                                                | O que encontrou                                                                                 | Limite                                   |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------------- |
| [Nemeth e outros, 2001](https://doi.org/10.1002/ejsp.58)              | Uma discordância verdadeira funcionou melhor que três formas de advogado do diabo encenado      | Resumo                                   |
| [Mitchell e outros, 1989](https://doi.org/10.1002/bdm.3960020103)     | Imaginar-se no futuro mudou pouco. Tratar o resultado como **certo** é que mudou as explicações | Resumo                                   |
| [Klein, 2007](https://hbr.org/2007/09/performing-a-project-premortem) | Técnica: suponha que o projeto já fracassou e peça as causas                                    | Só o começo abre; é prática, não medição |
| [Flyvbjerg, 2013](https://arxiv.org/abs/1302.3642)                    | Prever pelo que aconteceu em projetos parecidos reduz o otimismo                                | Resumo; o autor criou o método           |

## O que deixamos de fora

- **"O pré-mortem acha 30% mais motivos."** A frase é muito repetida e costuma citar o estudo de 1989.
  O resumo dele não traz esse número.
- **Os números de um "Council Mode"** (custo 4,2 vezes maior, menos erros), citados em blogs. A versão
  atual do artigo mudou de tema e o resumo não os traz.
- **A crítica ao estudo da Wharton** ([Mullens e Shen, 2026](https://arxiv.org/abs/2603.20225)) diz que o teste
  não tinha como achar efeito. A questão dos personagens segue aberta.
