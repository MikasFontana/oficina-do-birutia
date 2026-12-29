# 19 skills oficiais do Claude: não instale todas, instale as do seu trabalho

O repositório oficial da Anthropic tem 19 skills, não 30. Veja os 4 times, o comando para instalar e a pegadinha de segurança, com links oficiais.

Skill é a receita pronta do Claude: uma pastinha de instruções que ensina ele a fazer um serviço do seu jeito, toda vez igual. A Anthropic, a empresa do Claude, mantém um repositório oficial com 19 skills. Não são 30, como muita lista por aí promete. E você não precisa instalar todas: instale as do seu trabalho.

## Antes de começar

Tudo aqui foi conferido no repositório oficial anthropics/skills no GitHub em 29/12/2026 (github.com/anthropics/skills). As skills de exemplo já vêm disponíveis nos planos pagos do Claude.ai; no Claude Code você instala pelo catálogo. Skill de fonte desconhecida pode rodar código no seu computador: só instale de fonte confiável e leia antes.

## Como instalar (Claude Code)

Registre o catálogo oficial uma vez:

### Pedido: Comando

```
/plugin marketplace add anthropics/skills
```

Depois instale o pacote que você quer:

### Pedido: Comando

```
/plugin install document-skills@anthropic-agent-skills
```

### Pedido: Comando

```
/plugin install example-skills@anthropic-agent-skills
```

document-skills traz os 4 de documentos e example-skills traz 12 exemplos. Os 3 que faltam (claude-api, academy-guide e discernment-nudge) se instalam separados:

### Pedido: Comando

```
/plugin install claude-api@anthropic-agent-skills
```

### Pedido: Comando

```
/plugin install academy-guide@anthropic-agent-skills
```

### Pedido: Comando

```
/plugin install discernment-nudge@anthropic-agent-skills
```

 Depois de instalar, é só pedir em palavras: "use a skill de PDF para extrair os campos deste arquivo".

## Time 1 — Documentos

As 4 que movem os documentos do próprio Claude, abertas como referência:

- pdf — ler, criar e preencher PDF, inclusive formulário.
- docx — criar e editar Word.
- xlsx — criar e editar planilha Excel.
- pptx — criar e editar apresentação PowerPoint.
Links: github.com/anthropics/skills/tree/main/skills/pdf (troque o nome final por docx, xlsx ou pptx).

Pedido pronto para testar:

### Pedido: Pedido

```
Use a skill de documentos para transformar este texto em um PDF limpo, com título, tópicos curtos e uma tabela no fim. Me mostre o arquivo pronto e diga onde salvou.
```

## Time 2 — Design

- frontend-design — tela com direção visual própria, sem cara genérica de inteligência artificial.
- canvas-design — peça visual em canvas, pôster e arte.
- theme-factory — temas de cor e fonte prontos para aplicar.
- brand-guidelines — aplica a identidade da sua marca no que ele cria.
Links: github.com/anthropics/skills/tree/main/skills/frontend-design (idem para os outros nomes).

## Time 3 — Construção

- webapp-testing — testa seu site/app como visitante, com navegador.
- mcp-builder — cria servidor MCP, a ponte do Claude com outras ferramentas.
- web-artifacts-builder — monta página/artefato web completo.
- claude-api — ajuda a usar a API do Claude no seu programa.
Links: github.com/anthropics/skills/tree/main/skills/webapp-testing (idem para os outros nomes).

## Time 4 — Escrita e comunicação

- doc-coauthoring — escrever documento junto, com estrutura e revisão.
- internal-comms — comunicado interno, aviso e atualização de equipe.
- academy-guide — guia de estudo/aprendizado a partir de material.
- discernment-nudge — empurrão de discernimento: ele questiona antes de você decidir.
Links: github.com/anthropics/skills/tree/main/skills/doc-coauthoring (idem para os outros nomes).

## Bônus — as duas de brincar

- algorithmic-art — arte gerada por código.
- slack-gif-creator — GIF animado para Slack e conversa.
São as que completam as 19. Boas para testar sem compromisso.

## A melhor — skill-creator

A skill que cria a sua skill. Você mostra o serviço que repete, ela monta a receita, testa e melhora. Sinal de que você precisa de uma: fez o mesmo pedido 3 vezes.

Link: github.com/anthropics/skills/tree/main/skills/skill-creator

Pedido pronto:

### Pedido: Pedido

```
Quero criar uma skill minha. O serviço que eu repito é [descreva]. Me interrogue sobre como eu faço hoje, monte a skill, teste com um exemplo real e me mostre o resultado antes de salvar.
```

## Avisos

São 19 oficiais no repositório da Anthropic em 29/12/2026. Lista com 30, 42 ou 55 mistura skill de terceiros sem dizer.

Skill pode rodar código com as suas permissões. Só instale de fonte confiável, leia a pasta antes e teste em arquivo de cópia.

As de exemplo são demonstração educacional, segundo a própria Anthropic: o comportamento no seu Claude pode variar. Teste antes de confiar em tarefa crítica.

Plano pago: as skills de exemplo já estão nos planos pagos do Claude.ai; confira o seu plano em claude.com/pricing.

## Checklist final

- [ ] Escolhi só o time do meu trabalho
- [ ] Registrei o catálogo oficial uma vez
- [ ] Instalei o pacote certo (documentos ou exemplos)
- [ ] Testei com um arquivo de cópia
- [ ] Pensei num serviço repetido para virar minha skill
## Quem fez

Guia da Oficina do BirutIA. Fontes oficiais conferidas em 29/12/2026: repositório github.com/anthropics/skills.

Oficina do BirutIA - material gratuito. Conferido em 29/12/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
