# Mudanças

## 2.1 — 2026-12-31

O conselho avaliou a própria skill e achou cinco promessas que ela não cumpria.

- A skill só muda os próprios arquivos, faz commit ou envia com um sim do dono, dado na hora. Para quem
  só instalou, ela não muda nada e sugere abrir uma Issue.
- Os agentes podem receber mensagens do dono fora do resumo. Agora eles dizem se viram alguma e deixam
  a preferência de lado, e o README avisa.
- O comando de atualizar ganhou uma versão para o PowerShell, e o do sorteio funciona com qualquer
  pasta aberta.
- O tipo dos agentes é fixo, e o README explica que "só opina" é um pedido, não uma trava.
- `resultado:` funciona sem nota antiga e sem o claude-mem.
- Testes novos impedem que os cinco defeitos voltem.

## 2.0.1 — 2026-12-31

- Licença MIT, a pedido do dono.

## 2.0 — 2026-12-31

Pesquisa pedida pelo dono sobre as dores de quem usa conselhos de IA. As fontes estão em
[pesquisa](pesquisa/dores.md), e o motivo de cada escolha em [escolhas](pesquisa/escolhas.md).

**Novo na skill**

- Modos `rápido:`, `revisar:` e `resultado:`.
- A pergunta fica neutra antes de ir aos agentes, e a preferência do dono só volta no fim.
- Cada agente declara o que precisou supor e o que só ele viu.
- Na avaliação, só se muda de opinião por um fato novo. Quem discorda sozinho é protegido.
- A resposta final parte das opiniões originais, precisa escolher e corta motivo genérico.
- O Crítico trata o fracasso como certo e só escreve o que acha possível.
- Menos de três respostas: aviso e confiança baixa.

**Novo no projeto**

- Cinco guias, oito tipos de decisão, três exemplos fictícios e a base de pesquisa.
- Sorteio das respostas, verificador do projeto e testes.

## 1.2 — 2026-12-31

- Normas pedem a versão em vigor, e as respostas avaliadas levam os links.

## 1.1 — 2026-12-31

- O claude-mem guarda decisões, resultados e lições.

## 1.0 — 2026-12-31

- Primeira versão: quatro agentes opinam, se avaliam e viram uma recomendação.
