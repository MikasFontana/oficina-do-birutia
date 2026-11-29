# Obsidian ligado ao Claude e ao ChatGPT pelos conectores oficiais

O Obsidian publicou skills oficiais para a IA ler, escrever e organizar as suas notas, tabelas e quadros. Como instalar no Claude Code, pedidos prontos e os cuidados de privacidade.

O Obsidian é um aplicativo gratuito de notas que guarda tudo no seu computador. Agora ele tem skills oficiais para IA (GitHub obsidianmd/obsidian-skills, licença MIT), que ensinam o Claude, o ChatGPT e outros agentes a trabalhar do jeito do Obsidian. Usamos o Obsidian como memória da agência todos os dias, e estas skills estão instaladas aqui.

O Obsidian continua sem IA embutida. Quem traz a IA é você, com o agente que já usa.

## O que as skills ensinam

- obsidian-markdown: escrever notas no formato do Obsidian, com links entre notas e propriedades.
- obsidian-bases: criar tabelas que filtram e resumem as suas notas.
- json-canvas: montar quadros visuais, com cartões ligados.
- obsidian-cli: buscar e organizar notas com o app aberto.
- defuddle: transformar uma página da web em nota limpa.
## Passo a passo

### 1. Instale o Obsidian e crie um cofre

Baixe em obsidian.md. Se você já usa, crie um cofre separado para testar com a IA.

### 2. Instale as skills no Claude Code

Um comando por vez:

`

claude plugin marketplace add obsidianmd/obsidian-skills

`

`

claude plugin install obsidian@obsidian-skills

`

No app do Claude e no ChatGPT, procure "Obsidian" na lista de plugins ou conectores.

### 3. Dê acesso à pasta do cofre

As skills funcionam em qualquer agente que consiga ler e escrever os arquivos da pasta.

### 4. Use os pedidos prontos

### Pedido: Resumo da semana

```
Leia as notas que criei nos últimos 7 dias no meu cofre do Obsidian e monte uma nota "Resumo da semana" com os assuntos principais, as tarefas abertas e links para as notas de origem. Não apague nem altere nenhuma nota existente.
```

### Pedido: Tabela no Bases

```
Crie um arquivo do Bases que liste as notas da pasta [pasta] com data, status e tags. Mostre só as que estão "em andamento", da mais antiga para a mais nova.
```

### Pedido: Artigo vira nota

```
Transforme esta página em uma nota limpa no meu cofre, com título, resumo de 5 linhas, pontos principais e o link da fonte nas propriedades: [link]
```

### Pedido: Ligar notas parecidas

```
Procure notas que falam do mesmo assunto e ainda não se ligam. Mostre as duplas sugeridas e o motivo. Só crie os links depois que eu aprovar.
```

## Avisos

O conector não envia nada sozinho, mas toda nota que o agente lê entra na conversa e passa pelo modelo de IA. Não deixe dados sensíveis no cofre que a IA acessa.

Faça backup do cofre antes de pedir mudanças em massa.

## Checklist final

- [ ] Criei um cofre de teste
- [ ] Instalei as skills
- [ ] Testei um pedido que só lê
- [ ] Fiz backup antes de mudanças grandes
## Quem fez

Skills oficiais do Obsidian (github.com/obsidianmd/obsidian-skills, licença MIT), conferidas no GitHub em 28/11/2026. Guia escrito pela Oficina do BirutIA.

Oficina do BirutIA - material gratuito. Conferido em 28/11/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
