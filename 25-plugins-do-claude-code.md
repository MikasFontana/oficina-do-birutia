# 25 plugins do Claude Code: o que cada um faz e como instalar

Os 25 plugins do Claude Code conferidos nas fontes oficiais, agrupados por benefício: planejar, gastar menos token, revisar código, design, memória, texto e pesquisa. Com o comando de instalação de cada um e o aviso de segurança.

Um plugin é um pacote que coloca comandos, skills e ferramentas novas dentro do Claude Code. Neste guia estão os 25 que conferimos, com o comando de instalação, o que cada um faz e o que ele pede antes. Todos são gratuitos; o que você paga é o plano do Claude, e o Claude Code entra a partir do Pro (US$ 17 por mês no plano anual ou US$ 20 no mensal, segundo claude.com/pricing em 12/12/2026).

Leia antes de instalar. Segundo a documentação da Anthropic, um plugin pode rodar código no seu computador com as suas permissões, e hooks e servidores MCP rodam fora do sandbox. A Anthropic não controla o que vem dentro dos plugins. Estar no catálogo oficial não quer dizer que a Anthropic escreveu o plugin. Antes de instalar um plugin de terceiro, leia a lista "Will install" que o painel mostra e, no GitHub, os arquivos hooks/hooks.json, .mcp.json e a pasta bin.

## Como instalar um plugin

- O catálogo oficial da Anthropic (claude-plugins-official) já vem registrado. Para um plugin dele, é uma linha: /plugin install nome@claude-plugins-official.
- Para um plugin de outro catálogo, você adiciona o catálogo uma vez (/plugin marketplace add dono/repositorio) e depois instala (/plugin install nome@catalogo). Um comando por mensagem.
- Depois de instalar, rode /reload-plugins ou abra uma sessão nova. No terminal comum, claude plugin install, claude plugin list e claude plugin details nome fazem o mesmo.
- A forma direta /plugin install nome@catalogo pede o Claude Code 2.1.339 ou mais novo, segundo a documentação. Rode claude update se precisar.
- A atualização automática vem ligada só no catálogo oficial; nos de terceiros ela vem desligada.
## Planejar e organizar

### 1. Claude Code Setup (oficial, Anthropic)

Lê o seu projeto e recomenda as melhores automações por categoria: servidores MCP, skills, hooks, subagentes e comandos. Só lê, não altera nenhum arquivo. Depois de instalar, peça em palavras: "recomende automações para este projeto".

### Pedido: Instalar

```
/plugin install claude-code-setup@claude-plugins-official
```

### 2. Superpowers (oficial, Jesse Vincent)

Um método completo: brainstorm antes de codar, desenho aprovado por você, plano em tarefas curtas e execução por subagentes com revisão. Licença MIT.

### Pedido: Instalar

```
/plugin install superpowers@claude-plugins-official
```

### 3. Matt Pocock Skills (oficial, Matt Pocock)

Skills de engenharia que começam te interrogando sobre a ideia antes de construir (/grill-me, /grill-with-docs). Depois de instalar, rode /setup-matt-pocock-skills uma vez. Licença MIT.

### Pedido: Instalar

```
/plugin install mattpocock-skills@claude-plugins-official
```

### 4. GStack (terceiro, Garry Tan)

Um time de engenharia em comandos: /office-hours questiona a ideia, /review lê o diff atrás de bug, /qa testa e /gstack-ship revisa, testa e abre o pull request. Pede Git e Bun 1.4.2 ou mais novo. O setup registra hooks no settings.json da sua pasta de usuário, entre eles uma trava contra comando destrutivo. Os números de desempenho que o projeto divulga são medidos por ele. Licença MIT.

### Pedido: Instalar, passo 1

```
/plugin marketplace add garrytan/gstack
```

### Pedido: Instalar, passo 2

```
/plugin install gstack@gstack
```

### 5. Feature Dev (oficial, Anthropic)

O comando /feature-dev guia a criação de uma funcionalidade em 7 fases: descoberta, exploração do código, perguntas, arquitetura, implementação, revisão de qualidade e resumo.

### Pedido: Instalar

```
/plugin install feature-dev@claude-plugins-official
```

### 6. EGM, o Elephant-Goldfish Model (terceiro, Google)

Um agente guarda o contexto e escreve a especificação; outros agentes, que não viram a conversa, revisam o documento para achar suposição escondida. Comandos com o prefixo /egm: (/egm:egm-brainstorm, /egm:egm-draft, /egm:egm-review). O repositório está na organização do Google, mas o próprio README diz que não é um produto oficialmente suportado pelo Google. Precisa de uma sessão que crie subagentes. Licença Apache 2.0.

### Pedido: Instalar, passo 1

```
/plugin marketplace add google/elephant-goldfish-model
```

### Pedido: Instalar, passo 2

```
/plugin install egm@egm
```

## Gastar menos token

### 7. Ponytail (terceiro, Dietrich Gebert)

Faz o Claude agir como o "sênior preguiçoso": antes de escrever, pergunta se aquilo precisa existir, e escreve o mínimo que resolve, sem cortar validação nem segurança. Você ajusta com /ponytail lite, full, ultra ou off. Tem também /ponytail-review (revisa o que mudou antes do commit) e /ponytail-audit (ranqueia o que consertar primeiro no projeto inteiro). Segundo o próprio projeto, num teste com 39 tarefas no Claude Code: 45% menos tokens e 53% menos código. É número deles, não nosso. Licença MIT.

### Pedido: Instalar, passo 1

```
/plugin marketplace add DietrichGebert/ponytail
```

### Pedido: Instalar, passo 2

```
/plugin install ponytail@ponytail
```

### 8. Caveman (terceiro, Julius Brussee)

Faz o Claude falar e ler menos. Segundo o próprio projeto, sessões inteiras do Claude Code saíram 42,9% mais baratas em 32 tarefas com o Sonnet 5.5. Ponytail e Caveman atacam o mesmo gasto por lados diferentes: comece com um, meça e só depois some o outro. Licença Apache 2.0.

### Pedido: Instalar, passo 1

```
/plugin marketplace add JuliusBrussee/caveman
```

### Pedido: Instalar, passo 2

```
/plugin install caveman@caveman
```

## Código e revisão mais seguros

### 9. Code Review (oficial, Anthropic)

O comando /code-review solta 4 agentes em paralelo no seu pull request: 2 conferem as regras do CLAUDE.md, 1 procura bugs e 1 olha o histórico do git. Cada achado ganha uma nota de 0 a 100 e só aparece o que passa de 80. Com --comment, posta a revisão no PR. Precisa de Git e do GitHub CLI (gh) conectado.

### Pedido: Instalar

```
/plugin install code-review@claude-plugins-official
```

### 10. Security Guidance (oficial, Anthropic)

Três camadas: aviso na hora em que o Claude edita um arquivo com um dos cerca de 37 padrões perigosos (por exemplo, innerHTML cru ou segredo escrito no código), revisão do diff por um modelo e revisão no commit. Pede Claude Code 2.1.144 ou mais novo e Python 3.8 ou mais novo. As revisões usam o seu login do Claude Code ou uma chave de API.

### Pedido: Instalar

```
/plugin install security-guidance@claude-plugins-official
```

### 11. Commit Commands (oficial, Anthropic)

/commit revisa o que mudou, escreve a mensagem no estilo do seu repositório e evita arquivos como .env. /commit-push-pr faz o commit, o push e abre o pull request.

### Pedido: Instalar

```
/plugin install commit-commands@claude-plugins-official
```

### 12. Playwright (oficial, Microsoft)

Servidor MCP que deixa o Claude abrir o navegador, clicar, preencher formulário e tirar print, para testar o seu app. Precisa de Node.js. Licença Apache 2.0.

### Pedido: Instalar

```
/plugin install playwright@claude-plugins-official
```

### 13. Context7 (oficial, Upstash)

Servidor MCP hospedado que busca a documentação atual da biblioteca que você usa, para o Claude parar de inventar função. A chave de API é opcional: sem ela ele funciona de forma anônima, com limite de uso compartilhado. Licença MIT.

### Pedido: Instalar

```
/plugin install context7@claude-plugins-official
```

### 14. Understand Anything (terceiro, Egonex AI)

Analisa o projeto com vários agentes e monta um mapa navegável de arquivos, funções e dependências. Comandos: /understand, /understand-dashboard, /understand-chat. O README avisa que o primeiro /understand lê o projeto inteiro e pode gastar bastante token em projeto grande. Licença MIT.

### Pedido: Instalar, passo 1

```
/plugin marketplace add Egonex-AI/Understand-Anything
```

### Pedido: Instalar, passo 2

```
/plugin install understand-anything
```

## Design e conteúdo

### 15. Unslop (terceiro, Damir Sokolovsky)

Acha o "slop" de IA numa tela (gradiente roxo, brilho, emoji de rótulo, texto gritado), propõe uma direção a partir do seu produto e só então edita. Use assim: /unslop este dashboard. Para fotografar um site no ar, pede Playwright, Chromium e ffmpeg. Licença CC BY 4.0.

### Pedido: Instalar, passo 1

```
/plugin marketplace add heydamir/unslop
```

### Pedido: Instalar, passo 2

```
/plugin install unslop@heydamir
```

### 16. Frontend Design (oficial, Anthropic)

Uma skill que o Claude usa sozinho em trabalho de frontend, para criar interface com direção visual própria e fugir da estética genérica de IA.

### Pedido: Instalar

```
/plugin install frontend-design@claude-plugins-official
```

### 17. Impeccable (terceiro, Paul Bakaus)

Comandos de design com nome (/impeccable critique, audit, bolder, quieter, polish, distill) e um detector de slop com 63 regras fixas, sem modelo e sem chave, segundo o README. Rode /impeccable init uma vez por projeto. Licença Apache 2.0.

### Pedido: Instalar, passo 1

```
/plugin marketplace add pbakaus/impeccable
```

### Pedido: Instalar, passo 2

```
/plugin install impeccable@impeccable
```

### 18. UI UX Pro Max (terceiro, NextLevelBuilder)

Um banco de estilos de interface, paletas, pares de fonte e regras de UX que o Claude consulta antes de desenhar. Precisa de Python 3 (o script de busca usa só a biblioteca padrão). Licença MIT.

### Pedido: Instalar, passo 1

```
/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
```

### Pedido: Instalar, passo 2

```
/plugin install ui-ux-pro-max@ui-ux-pro-max-skill
```

### 19. Canva (oficial, Canva)

Cria, edita, redimensiona e confere a marca de designs do Canva, pelo servidor MCP da Canva. Entre as skills: post, story e carrossel de Instagram, miniatura de YouTube, redimensionar para redes sociais e folheto. Licença Apache 2.0.

### Pedido: Instalar

```
/plugin install canva@claude-plugins-official
```

## Memória

### 20. Claude-Mem (terceiro, thedotmack)

Memória entre sessões: um segundo agente anota o que aconteceu e a sessão seguinte abre com um índice. A memória fica no seu computador (pasta .claude-mem). Pede Node.js 20.19 ou 22.12 em diante. A coleta anônima de uso vem ligada; npx claude-mem telemetry disable desliga. Licença Apache 2.0.

### Pedido: Instalar, passo 1

```
/plugin marketplace add thedotmack/claude-mem
```

### Pedido: Instalar, passo 2

```
/plugin install claude-mem
```

### 21. Claude MD Management (oficial, Anthropic)

Audita os seus arquivos CLAUDE.md contra o código de hoje e dá nota, e o /revise-claude-md guarda no fim da sessão o que você teve que explicar ao Claude.

### Pedido: Instalar

```
/plugin install claude-md-management@claude-plugins-official
```

### 22. Skill Creator (oficial, Anthropic)

Cria uma skill do zero, melhora uma que já existe e roda testes para medir se ela funciona. É o caminho para transformar o que você repete em comando.

### Pedido: Instalar

```
/plugin install skill-creator@claude-plugins-official
```

## Texto e pesquisa

### 23. Humanizer (terceiro, Blader)

Edita texto de IA para soar como gente, sem mudar o que ele diz, com base na lista "Signs of AI writing" da Wikipédia. O autor avisa que ele não serve para enganar detector. Pede Claude Code 2.1.142 ou mais novo. Licença MIT.

### Pedido: Instalar, passo 1

```
/plugin marketplace add blader/humanizer
```

### Pedido: Instalar, passo 2

```
/plugin install humanizer@humanizer
```

### 24. Document Skills (oficial, Anthropic)

As skills da Anthropic para criar e editar Word, PDF, PowerPoint e Excel. Segundo o README do repositório, elas são Apache 2.0.

### Pedido: Instalar, passo 1

```
/plugin marketplace add anthropics/skills
```

### Pedido: Instalar, passo 2

```
/plugin install document-skills@anthropic-agent-skills
```

### 25. Last 30 Days (terceiro, mvanhorn)

Pesquisa em paralelo o que saiu nos últimos 30 dias. Reddit, Hacker News, Polymarket e GitHub funcionam sem configurar; o assistente de configuração libera X, YouTube, TikTok e outros. Licença MIT.

### Pedido: Instalar, passo 1

```
/plugin marketplace add mvanhorn/last30days-skill
```

### Pedido: Instalar, passo 2

```
/plugin install last30days
```

## Quem briga com quem

- Planejar antes de codar: Superpowers, Matt Pocock Skills, GStack, Feature Dev e EGM mudam o jeito de planejar. Não ligue vários ao mesmo tempo no começo; teste um (dica nossa).
- Gastar menos: Ponytail escreve menos código; Caveman fala e lê menos. Um de cada vez, e meça com claude plugin details nome (a linha "Always-on" mostra o que o plugin soma em toda sessão).
- Design: Frontend Design e UI UX Pro Max ajudam a criar tela nova; Unslop e Impeccable consertam tela pronta.
- Revisão: /ponytail-review antes do commit, /code-review no pull request e Security Guidance na hora de editar.
## Manutenção

- claude plugin list mostra o que está instalado. Na aba Installed do /plugin, o grupo "Not used recently" aponta o que você pode desligar.
- claude plugin disable nome@catalogo desliga; claude plugin uninstall nome@catalogo remove.
- Remover um catálogo desinstala os plugins que vieram dele (claude plugin marketplace remove nome).
Observação. O Agent Reach, que muita gente confunde com plugin, não é plugin: é um programa de terminal instalado por linha de comando (uv tool install), e por isso ficou fora desta lista.

## Fontes

- Documentação do Claude Code: plugins, instalação e segurança de plugins (code.claude.com/docs/en/plugins).
- Catálogo oficial da Anthropic (github.com/anthropics/claude-plugins-official) e o repositório de cada plugin no GitHub, lidos em 12 e 13/12/2026.
- Planos do Claude: claude.com/pricing.
Oficina do BirutIA - material gratuito. Conferido em 13/12/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
