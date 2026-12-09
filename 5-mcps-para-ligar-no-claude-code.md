# 5 MCPs para ligar no Claude Code

Perplexity, Playwright, Firecrawl, Glif e Chrome: o que cada MCP faz, o comando para ligar no Claude Code, um pedido para testar e o que cada um pede para funcionar.

Um MCP funciona como uma tomada: você liga uma ferramenta ao Claude Code e ele ganha um poder novo na hora, como pesquisar na internet, controlar o navegador ou gerar imagens. Este guia mostra cinco MCPs, o que cada um faz por você e como ligar.

Antes de começar. Os comandos abaixo foram conferidos nas páginas oficiais de cada projeto em 08/12/2026 e podem mudar em versões novas. Cada MCP tem um pedido do que precisa para funcionar (conta, chave ou plano), indicado em cada passo.

## Passo a passo

### 1. Playwright: o Claude controla o navegador

Preenche formulários, testa o seu site e sobe arquivos, tudo por pedido em português. É da Microsoft e é de código aberto. Precisa do Node.js instalado.

### Pedido: Ligar o Playwright

```
claude mcp add playwright npx @playwright/mcp@latest
```

### Pedido: Pedido · testar o formulário

```
Abra o site [endereço do meu site], preencha o formulário de contato com dados de teste, envie e me diga se apareceu a mensagem de sucesso. Se algo der errado, descreva o erro.
```

O que pede: nada além do Node.js. Comece por este, que é o mais fácil de ligar.

### 2. Perplexity: pesquisa em tempo real com a fonte

O Claude pesquisa na internet e traz a resposta com a fonte, sem você abrir uma aba.

### Pedido: Ligar o Perplexity

```
claude mcp add --transport http perplexity https://api.perplexity.ai/mcp
```

Depois, dentro do Claude Code, digite /mcp e siga o login do Perplexity.

### Pedido: Pedido · pesquisar com fonte

```
Pesquise na internet as novidades desta semana sobre [assunto] e me traga um resumo em tópicos, com o link da fonte de cada item. Se não achar fonte, diga que não achou.
```

O que pede: uma conta no Perplexity. O uso é cobrado como na API do Perplexity, na conta que você escolher no login. Veja os valores na página de preços do Perplexity antes de usar muito.

### 3. Firecrawl: lê um site inteiro

O Claude lê as páginas de um site e traz o conteúdo para a conversa. Serve para estudar concorrentes e revisar o seu próprio site.

### Pedido: Ligar o Firecrawl (versão gratuita, sem chave)

```
claude mcp add --transport http firecrawl https://mcp.firecrawl.dev/v2/mcp
```

Na versão sem chave funcionam a leitura de uma página, a busca e a leitura de arquivos, com limite de uso. Para ter todas as ferramentas, entre com a sua conta:

### Pedido: Ligar o Firecrawl com a sua conta

```
claude mcp add --transport http firecrawl https://mcp.firecrawl.dev/v2/mcp-oauth
```

### Pedido: Pedido · estudar um concorrente

```
Use o Firecrawl para ler o site [endereço do concorrente] e me diga: quais serviços ele oferece, como descreve os benefícios e o que ele faz melhor do que o meu site. Cite a página de onde tirou cada informação.
```

O que pede: nada na versão sem chave. Com conta, o plano gratuito tem créditos limitados.

### 4. Glif: imagem, vídeo e áudio pelo Claude

Você descreve o que quer e o Glif escolhe os modelos e gera, sem você trocar de aplicativo.

### Pedido: Ligar o Glif

```
claude plugin marketplace add glifxyz/glif-mcp-server
claude plugin install glif@glif
```

Depois, digite /mcp dentro do Claude Code e entre com a sua conta do Glif.

### Pedido: Pedido · gerar uma imagem

```
Use o Glif para criar uma imagem quadrada de [o que você quer], estilo [estilo], e me mostre o resultado.
```

O que pede: uma conta no Glif. As gerações gastam créditos da conta; veja o plano em glif.app antes de gerar vídeo.

### 5. Chrome: o Claude vê e usa o seu navegador

O Claude abre abas no seu Chrome, usa os sites em que você já está logado e para para você resolver login ou captcha. Serve para testar a sua página, ler erros e preencher formulários.

1. Instale a extensão Claude in Chrome (versão 1.0.36 ou mais nova) pela loja do Chrome.

2. Entre no Claude Code com /login.

3. Inicie com o comando:

### Pedido: Ligar o Chrome

```
claude --chrome
```

Para conferir ou trocar de navegador, digite /chrome.

### Pedido: Pedido · testar a minha página

```
Abra [endereço da minha página] no Chrome, veja se há erros no console e me diga o que corrigir primeiro.
```

O que pede: um plano da Anthropic (Pro, Max, Ultra, Team ou Enterprise) e login pelo /login; não funciona com chave de API. Funciona no Chrome e no Edge e não funciona no WSL.

## Cuidados importantes

Um MCP dá acesso real: o Claude pode agir no seu navegador, na sua conta e nos seus arquivos. Aprove cada ação com atenção e prefira dados de teste.

Nunca cole chaves nem senhas na conversa. Configure a chave direto no programa.

Instale só pelos comandos das páginas oficiais. Desconfie de lista de comandos mandada por mensagem.

Respeite os termos de uso dos sites que o Claude ler ou controlar, e não use dados pessoais de terceiros sem permissão.

## Checklist final

- [ ] Instalei o Node.js e liguei o Playwright
- [ ] Testei um MCP com dados de teste antes de usar de verdade
- [ ] Conferi o que cada MCP pede (conta, chave ou plano) antes de ligar
- [ ] Não colei nenhuma chave na conversa
## Quem fez

Páginas oficiais do Playwright (playwright.dev), da documentação do Perplexity (docs.perplexity.ai), do Firecrawl (github.com/firecrawl/firecrawl-mcp-server), do Glif (github.com/glifxyz/glif-mcp-server) e da documentação do Claude Code (code.claude.com/docs/en/chrome). Guia escrito pela Oficina do BirutIA.

Oficina do BirutIA - material gratuito. Conferido em 08/12/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
