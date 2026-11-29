# Nod: o agente pessoal do n8n que pede o seu sim antes de agir

Um agente aberto e gratuito que roda no seu computador, usa sites e apps de verdade e para antes de enviar, pagar ou apagar. Veja como instalar, os primeiros pedidos e os cuidados de uma versão em teste.

O Nod é um agente pessoal criado pelo laboratório do n8n (a ferramenta de automação). Ele tem um navegador e uma área de trabalho só dele, dentro do seu computador, e faz tarefas chatas: juntar notas fiscais, preparar o resumo de uma reunião, acompanhar o preço de um produto. A diferença é a aprovação: o que envia, paga, posta ou apaga fica parado esperando o seu sim.

O código é aberto (GitHub n8n-io/nod, licença Apache 2.0) e o app é gratuito. Ele funciona sem conta no n8n.

É uma prévia de pesquisa: versão em teste, para conhecer com calma.

## Do que você precisa

- Computador: Mac (versão 14 ou mais nova). No Windows 11 e no Linux, a versão ainda está em prévia.
- Um modelo de IA: login com ChatGPT Plus ou Pro, ou uma chave de API (OpenAI, Anthropic, Gemini e outros). É aqui que está o custo.
## Passo a passo

### 1. Baixe o instalador

Pelo site oficial (nod.n8n.io) ou pela página Releases do GitHub. Escolha o arquivo do seu sistema.

### 2. Escolha o modelo e conecte só o necessário

Ele conecta Gmail, Agenda, Drive, Slack e Notion. Comece com uma conta, de preferência pessoal.

### 3. Defina um limite de gasto

Nas configurações, coloque um teto mensal. O app também pede confirmação quando uma tarefa passa de um valor que você define.

### 4. Comece por pedidos que só leem

### Pedido: Resumo das reuniões

```
Leia a minha agenda desta semana e os e-mails relacionados e me mande um resumo de uma página de cada reunião: com quem é, o que já conversamos e o que está pendente. Não envie nada para ninguém.
```

### Pedido: Monitor de preço

```
Uma vez por dia, confira o preço deste produto: [link]. Só me avise se ficar abaixo de [valor].
```

### 5. Só depois, pedidos que mexem em algo

### Pedido: Notas de fornecedor

```
Procure no meu Gmail as notas fiscais de fornecedor do mês passado, baixe os PDFs e salve na pasta [Financeiro/mês] do Drive. Me mostre a lista antes de salvar.
```

## Como a aprovação funciona

- Cada passo que muda algo é conferido contra o seu pedido e as suas regras.
- Envio, pagamento, post e exclusão passam por uma checagem extra.
- Senhas e cartões ficam em um cofre local e, segundo o projeto, não passam pelo modelo de IA.
- Tudo fica registrado na tela de uso.
## Avisos

A checagem de segurança também é feita por IA e pode errar, segundo o próprio repositório. Leia antes de aprovar.

O envio de dados de uso vem ligado: desligue em Settings, Privacy, se preferir.

Ele para quando o computador dorme e cada instalação tem um dono só.

Não conecte contas de clientes enquanto estiver testando.

## Checklist final

- [ ] Baixei do site ou do GitHub oficial
- [ ] Conectei só uma conta
- [ ] Defini limite de gasto
- [ ] Comecei por pedidos que só leem
## Quem fez

Nod, da n8n Labs (github.com/n8n-io/nod, licença Apache 2.0), conferido no GitHub em 28/11/2026. Guia escrito pela Oficina do BirutIA.

Oficina do BirutIA - material gratuito. Conferido em 28/11/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
