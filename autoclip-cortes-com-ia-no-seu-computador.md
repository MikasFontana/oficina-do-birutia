# AutoClip: cortes de vídeo com IA no seu computador

Instale o AutoClip, aplicativo gratuito e de código aberto que transforma um vídeo longo em cortes prontos para Reels, Shorts e TikTok, com legenda, capa e título. Passo a passo, pedidos para usar com o seu chat de IA e os cuidados.

O AutoClip é um aplicativo gratuito, de código aberto (licença MIT), que pega um vídeo longo, um link ou uma live e devolve cortes prontos para postar. Segundo o projeto, a IA acha os melhores trechos, enquadra quem está falando, coloca legenda, gera capa e título e exporta no formato de cada rede. O corte e a renderização acontecem no seu computador, sem fila de envio e sem assinatura.

Atenção. O aplicativo é gratuito, mas a IA que analisa o vídeo pode usar a sua chave de um provedor na nuvem, que cobra por uso. Com um modelo local (Ollama ou LM Studio) não é preciso chave. O instalador não tem assinatura digital: baixe somente da página oficial de Releases do projeto.

## Passo a passo

### 1. Baixe o instalador oficial

Abra a página oficial: github.com/zhouxiaoka/autoclip/releases/latest. Escolha o arquivo do seu computador:

- Windows 10 ou 11: o arquivo que termina em x64-setup.exe.
- Mac com chip Apple (M1 ou mais novo): o arquivo .dmg com aarch64 no nome.
O Python e o FFmpeg já vêm dentro do instalador. Mac com chip Intel e Linux usam outro caminho (Docker), descrito no repositório.

### 2. Libere a primeira abertura

Como o instalador não tem assinatura digital, o sistema avisa antes de abrir:

- Windows: na tela azul do SmartScreen, clique em Mais informações e depois em Executar assim mesmo.
- Mac: vá em Ajustes do Sistema, Privacidade e Segurança, e clique em Abrir mesmo assim.
Faça isso só se o arquivo veio da página oficial acima. Cada versão traz um arquivo build-provenance.json com o código de verificação (SHA-256) para quem quiser conferir o instalador.

### 3. Teste primeiro, sem chave

Abra o aplicativo e use o botão Experimentar o exemplo (em inglês, Try the built-in example). Ele roda sem chave de IA e mostra como é o resultado antes de você configurar qualquer coisa.

### 4. Escolha a IA que vai analisar os vídeos

Em Configurações (Settings), escolha um provedor de IA na nuvem e cole a sua chave, ou use um modelo local (Ollama ou LM Studio) para trabalhar sem internet. Teste a conexão e salve. O aplicativo tem a tela em vários idiomas, incluindo português.

### 5. Coloque o vídeo e escolha a rede

Cole o link do vídeo, arraste um arquivo ou use a aba Replay de live para importar a gravação de uma transmissão. Marque onde vai postar (Instagram Reels, YouTube Shorts ou TikTok) e clique em Gerar. A rede que vem marcada de início pode não ser a que você usa: confira antes de gerar.

### 6. Revise e baixe

Assista a cada corte antes de baixar. Confira nomes, números e frases que fiquem fora de contexto.

## Pedidos para usar junto com o seu chat de IA

Funcionam no Claude, no ChatGPT ou no Gemini.

### Pedido: Achar os melhores momentos antes de cortar

### Pedido: Melhores momentos

```
Vou colar a transcrição de um vídeo meu sobre [tema]. Aponte os 5 trechos com mais chance de prender a atenção como vídeo curto, com o minuto de início e de fim de cada um e uma frase explicando por quê.
```

### Pedido: Frases de abertura

### Pedido: Frase de abertura

```
Este é o texto de um corte de [duração] segundos: [cole o texto]. Escreva 5 opções de frase para aparecer na tela nos 3 primeiros segundos, com no máximo 8 palavras cada.
```

### Pedido: Texto do post

### Pedido: Texto do post

```
Escreva a legenda de um Reels sobre [assunto do corte] para [meu público]. Primeira linha com gancho, duas frases de contexto e uma pergunta no fim para puxar comentário.
```

## Opcional: usar pelo Claude Code

O projeto tem um servidor MCP para o Claude Code cortar vídeos pelo terminal. Precisa de Python 3.10 ou mais novo e do FFmpeg instalados.

### Pedido: Ligar o AutoClip no Claude Code

```
claude mcp add autoclip -- uvx autoclip-mcp
```

## Cuidados importantes

Corte somente vídeos seus ou de quem autorizou. Vídeo de outra pessoa tem dono, mesmo que esteja público.

A IA escolhe trechos, títulos e legendas: revise tudo antes de postar.

Nuvem cobra por uso: acompanhe o gasto na conta do provedor. Com modelo local, o custo é zero, mas fica mais lento em computador simples.

Se o vídeo tiver dados pessoais de outras pessoas, prefira o modelo local.

Instale somente pelo link oficial e nunca por arquivo recebido em mensagem.

## Checklist final

- [ ] Baixei o instalador na página oficial de Releases
- [ ] Testei o exemplo antes de configurar a IA
- [ ] Conferi a rede marcada antes de gerar
- [ ] Revisei cada corte antes de postar
## Quem fez

Projeto AutoClip (github.com/zhouxiaoka/autoclip), licença MIT; informações conferidas no README e na página de Releases em 08/12/2026. Guia escrito pela Oficina do BirutIA.

Oficina do BirutIA - material gratuito. Conferido em 08/12/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
