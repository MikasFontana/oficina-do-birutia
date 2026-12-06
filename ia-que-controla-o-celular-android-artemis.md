# IA que controla um celular Android (Artemis, do Google)

O Artemis, de código aberto do Google, deixa um assistente de IA usar um celular Android como uma pessoa: abrir aplicativos, tocar, digitar e tirar prints. Veja como testar em um aparelho de teste e os cuidados necessários.

O Artemis (repositório google/artemis, licença Apache 2.0) transforma instruções em português ou inglês em ações reais em um celular Android: abre aplicativos, toca na tela, rola, digita e registra prints e logs. Ele nasceu para testes de aplicativos e também serve para tarefas do dia a dia.

Ele traz um servidor MCP, o que permite ligar o celular a assistentes como o Claude Code, o Codex, o Windsurf e o Antigravity, além de um painel no navegador com espelho da tela e repetição das execuções. O projeto informa dois modos: o Flash, rápido (cerca de 3 a 5 segundos por passo), e o Pro, mais cuidadoso, que confere o alvo antes de cada ação.

Use um aparelho de teste ou um emulador. Não conecte o celular pessoal com banco, e-mail e redes sociais abertos.

## Passo a passo

### 1. Prepare o aparelho

Ative a depuração USB no celular Android (opções do desenvolvedor) e conecte-o ao computador por cabo. Também funciona com emulador.

### 2. Baixe o projeto

### Pedido: Baixar

### Pedido: Baixar

```
git clone https://github.com/google/artemis.git
cd artemis
```

### 3. Inicie

O script de inicialização detecta e instala o que falta (ADB, scrcpy, FFmpeg e o gerenciador Python uv) e oferece instalar as configurações do MCP nos seus assistentes. No Windows, use o PowerShell, dentro da pasta.

### Pedido: Iniciar no Windows

### Pedido: Iniciar no Windows

```
.\start.bat
```

No Mac e no Linux, o comando é ./start.sh. O painel abre em http://localhost:8000, com um assistente para conectar o aparelho.

### 4. Ligue ao Claude Code

O instalador pergunta se você quer configurar o MCP. Para fazer depois, o README indica este comando, que instala para todos os assistentes compatíveis.

### Pedido: Instalar o MCP

### Pedido: Instalar o MCP

```
uv run artemis mcp --install all
```

O README recomenda também instalar as regras de comportamento (rules.md), que ensinam o assistente a testar sem inventar interações.

### 5. Peça uma tarefa simples

Comece por algo inofensivo e que você possa acompanhar na tela.

### Pedido: Primeira tarefa

### Pedido: Primeira tarefa

```
Abra o aplicativo de relógio do celular, crie um alarme para daqui a 10 minutos e depois apague o alarme. Tire um print ao final.
```

## Cuidados importantes

A IA enxerga e toca na tela do celular. Imagens da tela podem ser vistas pelo modelo de IA que você configurar, então não deixe abertas conversas, contas ou dados pessoais.

Não peça a ela para pagar, comprar, enviar mensagens ou apagar contas. Acompanhe cada execução.

Confira no README qual modelo de IA a ferramenta pede na primeira configuração e se ele cobra pelo uso.

Mantenha o aparelho de teste sem cartão cadastrado.

## Checklist final

- [ ] Usei um aparelho de teste ou emulador
- [ ] Li o script de inicialização antes de rodá-lo
- [ ] Comecei por uma tarefa simples e acompanhei a tela
- [ ] Não deixei contas pessoais abertas no aparelho
- [ ] Sei qual modelo de IA está sendo usado e o custo
## Quem fez

Artemis (github.com/google/artemis). Guia escrito pela Oficina do BirutIA.

Oficina do BirutIA - material gratuito. Conferido em 06/12/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
