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
| **Crítico**  | Parte de "passou um ano e deu errado" e mostra os piores casos     |

## Instalar

Windows (PowerShell):

```powershell
git clone https://github.com/Projetos767/BestCouncil.git "$HOME\.claude\skills\conselho"
```

Mac ou Linux:

```bash
git clone https://github.com/Projetos767/BestCouncil.git ~/.claude/skills/conselho
```

Depois, abra uma conversa nova. Para usar em um projeto só, copie o `SKILL.md` para
`.claude/skills/conselho/` dentro dele.

## Usar

```text
/conselho vale a pena cobrar assinatura agora ou esperar ter mais usuários?
```

A resposta traz a recomendação e o quanto confiar nela, os motivos, os piores casos, onde os agentes
discordaram, o que ainda é palpite, quando rever e um próximo passo.

## Bom saber

- **Só roda quando você chama.** O Claude não consegue iniciar o conselho sozinho.
- **Só opina.** Os agentes não mudam arquivos, não publicam e não compram nada.
- **Gasta mais do limite** que uma pergunta normal: são quatro agentes, com duas rodadas cada.
- **Os quatro são o mesmo Claude.** Se todos concordarem, isso não prova que a decisão está certa.
- **Não substitui** médico, advogado, contador ou consultor de investimentos.

## Atualizar

```bash
git -C ~/.claude/skills/conselho pull
```

A skill melhora com o uso. O que ela aprendeu fica no fim do [SKILL.md](SKILL.md), em
"Aprendizados".

Com o [claude-mem](https://github.com/thedotmack/claude-mem) instalado (opcional), ela também guarda
cada decisão e como terminou, para comparar o que os agentes previram com o que aconteceu. Essas
notas ficam no seu claude-mem, não neste repositório.

## Créditos

A ideia vem do [llm-council](https://github.com/karpathy/llm-council), de Andrej Karpathy, que usa
IAs de empresas diferentes. Aqui não há código dele: é só o Claude, sem chave paga.
