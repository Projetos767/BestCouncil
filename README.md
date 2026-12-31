# BestCouncil

Uma skill do [Claude Code](https://code.claude.com/docs) para decisões grandes: preço, lançamento,
prioridade, contratação, mudança de rumo. Serve para qualquer projeto.

Você digita `/conselho` e a decisão. Quatro agentes com olhares diferentes opinam, criticam uns aos
outros sem saber quem escreveu o quê, e o Claude junta tudo em uma recomendação.

| Olhar        | O que faz                                                          |
| ------------ | ------------------------------------------------------------------ |
| **Usuário**  | Fala por quem vai usar, comprar ou sentir o efeito                 |
| **Executor** | Diz o que dá para fazer, quanto custa e o que quebra               |
| **Riscos**   | Cuida de lei, privacidade, contratos, custo e do que não tem volta |
| **Crítico**  | Parte de "já deu errado, por quê?" e mostra os piores casos        |

## Instalar

Windows (PowerShell):

```powershell
git clone https://github.com/Projetos767/BestCouncil.git "$HOME\.claude\skills\conselho"
```

Mac ou Linux:

```bash
git clone https://github.com/Projetos767/BestCouncil.git ~/.claude/skills/conselho
```

Depois, abra uma conversa nova. Para usar em um projeto só, copie `SKILL.md`, `guias/` e `tipos/` para
`.claude/skills/conselho/` dentro dele.

## Usar

```text
/conselho vale a pena cobrar assinatura agora ou esperar ter mais usuários?
```

| Você digita                              | Para quê                                                       |
| ---------------------------------------- | -------------------------------------------------------------- |
| `/conselho <decisão>`                    | Conselho completo: opinam, se avaliam e viram uma recomendação |
| `/conselho rápido: <decisão>`            | Quatro opiniões, sem a avaliação. Gasta menos                  |
| `/conselho revisar: <decisão>`           | Ver se uma decisão antiga ainda faz sentido                    |
| `/conselho resultado: <o que aconteceu>` | Contar como terminou, para a skill aprender                    |

A resposta traz a recomendação e o quanto confiar nela, os motivos, os piores casos, onde os agentes
discordaram, o que ainda é palpite, quando rever e um próximo passo.

Veja um [exemplo completo](exemplos/completo.md), um [rápido](exemplos/rapido.md) e
[quando o conselho não roda](exemplos/sem-conselho.md).

## Como funciona

```mermaid
flowchart TD
  P[Seu pedido] --> Q{Precisa de conselho?}
  Q -- não --> D[Resposta direta]
  Q -- sim --> R[Resumo neutro, igual para todos]
  R --> U[Usuário] & E[Executor] & S[Riscos] & C[Crítico]
  U & E & S & C --> F[Suposições conferidas com você]
  F -- completo --> A[Avaliação às cegas, em ordem sorteada]
  F -- rápido --> J[Recomendação]
  A --> J
  J --> M[(Memória, se houver)]
  M -. resultado .-> L[Melhoria na skill, com o seu sim]
```

O [SKILL.md](SKILL.md) tem o essencial e é curto de propósito, porque é lido inteiro a cada uso. O
resto só é aberto quando precisa:

- **Guias:** [preparar](guias/1-preparar.md), [opinar](guias/2-opinar.md),
  [avaliar](guias/3-avaliar.md), [juntar](guias/4-juntar.md) e [memória](guias/5-memoria.md).
- **Tipos de decisão:** [preço](tipos/preco.md), [lançamento](tipos/lancamento.md),
  [prioridade](tipos/prioridade.md), [contratação](tipos/contratacao.md),
  [mudança de rumo](tipos/mudanca-de-rumo.md), [tecnologia](tipos/tecnologia.md),
  [parceria](tipos/parceria.md) e [carreira](tipos/carreira.md).
- **Pesquisa:** [as dores de quem usa](pesquisa/dores.md), [os estudos](pesquisa/estudos.md) e
  [o motivo de cada escolha](pesquisa/escolhas.md).

## Bom saber

- **Só roda quando você chama.** O Claude não consegue iniciar o conselho sozinho.
- **Só opina.** Os agentes recebem a ordem de não mudar arquivos, não publicar e não comprar nada. É
  um pedido, não uma trava: eles têm ferramentas para isso. Leia os pedidos de permissão.
- **Os agentes podem ver mais que o resumo.** Eles recebem as instruções do projeto aberto
  (`CLAUDE.md`) e, como já aconteceu, mensagens suas. A skill pede que ignorem a sua preferência, mas
  não garante que ela não pese.
- **Gasta mais do limite** que uma pergunta normal: são quatro agentes, com duas rodadas cada.
- **Os quatro são o mesmo Claude.** Se todos concordarem, isso não prova que a decisão está certa.
- **Não promete acertar mais.** Os estudos sobre conselhos de IA se dividem. O ganho mais provável é
  enxergar mais lados e mais riscos antes de decidir.
- **Não substitui** médico, advogado, contador ou consultor de investimentos.

## Atualizar

Windows (PowerShell):

```powershell
git -C "$HOME\.claude\skills\conselho" pull
```

Mac ou Linux:

```bash
git -C ~/.claude/skills/conselho pull
```

A skill melhora com o uso, mas só muda os próprios arquivos com o seu sim. Se você só instalou, ela não
muda nada: conte o caso nas [Issues](https://github.com/Projetos767/BestCouncil/issues). O que ela
aprendeu fica no fim do [SKILL.md](SKILL.md), em "Aprendizados", e o histórico em
[MUDANCAS.md](MUDANCAS.md).

Com o [claude-mem](https://github.com/thedotmack/claude-mem) instalado (opcional), ela também guarda
cada decisão e como terminou, para comparar o que os agentes previram com o que aconteceu. Essas
notas ficam no seu claude-mem, não neste repositório.

Quer contar uma dor ou sugerir algo? Veja [como contribuir](CONTRIBUIR.md).

## Licença

[MIT](LICENSE): pode usar, mudar e compartilhar, até em projeto pago, desde que mantenha o aviso de
autoria e a licença. Vem sem garantia.

## Créditos

A ideia vem do [llm-council](https://github.com/karpathy/llm-council), de Andrej Karpathy, que usa
IAs de empresas diferentes. Aqui não há código dele: é só o Claude, sem chave paga.
