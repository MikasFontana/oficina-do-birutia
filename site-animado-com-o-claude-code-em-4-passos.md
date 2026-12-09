# Site animado com o Claude Code em 4 passos

Instale o Claude Code, a biblioteca de animação Motion, a skill UI UX Pro Max e o 21st.dev, e peça ao Claude um site animado com cara de agência. Comandos conferidos, pedidos prontos e cuidados.

Com o Claude Code você descreve o site que quer e ele escreve o código, com as animações. Para o resultado ficar bonito, vale ligar quatro ferramentas: o próprio Claude Code, a biblioteca de animação Motion, a skill UI UX Pro Max (que ensina o Claude a pensar como designer) e o 21st.dev (uma biblioteca de componentes prontos). Este guia mostra como ligar cada uma.

Antes de começar. Os comandos foram conferidos nas páginas oficiais em 08/12/2026 e podem mudar em versões novas. Você precisa do Node.js instalado e de uma conta que o Claude Code aceite (veja o primeiro passo). Algumas ferramentas têm partes pagas, indicadas em cada passo.

## Passo a passo

### 1. Instale o Claude Code

É ele que escreve o site por você. Abra o terminal e rode o comando do seu sistema.

### Pedido: Windows (PowerShell)

```
irm https://claude.ai/install.ps1 | iex
```

### Pedido: Mac, Linux ou WSL

```
curl -fsSL https://claude.ai/install.sh | bash
```

Para conferir, rode claude --version. Depois, entre na pasta do seu projeto, digite claude e faça o login quando ele pedir. A instalação nativa se atualiza sozinha em segundo plano.

### 2. Instale o Motion, a biblioteca de animação

O Motion (antes chamado Framer Motion) faz os elementos entrarem na tela, deslizarem e reagirem ao clique. É gratuito e de código aberto. Dentro da pasta de um projeto React, rode:

### Pedido: Instalar o Motion

```
npm install motion
```

No código, os componentes vêm de motion/react. Você não precisa escrever isso: o Claude usa quando você pede animações.

### 3. Instale a skill UI UX Pro Max

Ela dá ao Claude um olhar de designer, com estilos, paletas de cores, fontes e boas práticas de interface. É de código aberto (licença MIT) e precisa do Python 3. Dentro do Claude Code, rode os dois comandos:

### Pedido: Instalar a skill

```
/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
/plugin install ui-ux-pro-max@ui-ux-pro-max-skill
```

### 4. Conecte o 21st.dev

É uma biblioteca de componentes prontos, como menus, cartões e seções de página. Gere a sua chave em 21st.dev/mcp e rode:

### Pedido: Conectar o 21st.dev

```
npx @21st-dev/cli@latest init --client claude
```

O comando mostra a configuração para o Claude Code, com um espaço para a chave. Cole a chave só nessa configuração, nunca na conversa. A busca de componentes é gratuita; baixar o código de um componente e gerar telas novas podem ter limites ou custo no seu plano, então confira na página do serviço.

## Como pedir o site

A dica de ouro: não comece do zero. Escolha um componente pronto, peça para o Claude trocar pelas suas cores e pelo seu texto, e vá ajustando.

### Pedido: Começar a partir de um componente

### Pedido: Site a partir de um componente

```
Use o 21st.dev para buscar uma seção de abertura (hero) moderna para [tipo de negócio]. Coloque no meu projeto, troque as cores para [minhas cores] e o texto para [meu texto]. Use o Motion para a entrada dos elementos.
```

### Pedido: Animação de entrada

### Pedido: Animação de entrada

```
Na página inicial, faça o título, o subtítulo e o botão entrarem em sequência, com um deslizar suave de baixo para cima, usando o Motion. Mantenha a animação curta e sem atrapalhar a leitura.
```

### Pedido: Revisão de design

### Pedido: Revisão de design

```
Revise a página como um designer: confira hierarquia, contraste das cores, tamanho das fontes e espaçamento no celular e no computador. Liste o que melhorar e aplique as correções.
```

## Cuidados importantes

Teste o site no celular e no computador antes de publicar, e confira se as animações não ficam pesadas.

Nunca cole chaves nem senhas na conversa. Configure a chave direto na configuração da ferramenta.

Revise o código e os textos que o Claude escrever, principalmente promessas, preços e dados do seu negócio.

Instale só pelos comandos das páginas oficiais.

## Checklist final

- [ ] Instalei o Claude Code e conferi com claude --version
- [ ] Instalei o Motion no meu projeto
- [ ] Instalei a skill UI UX Pro Max
- [ ] Conectei o 21st.dev sem colar a chave na conversa
- [ ] Testei o site no celular antes de publicar
## Quem fez

Documentação oficial do Claude Code (code.claude.com/docs/en/setup), do Motion (motion.dev), do repositório UI UX Pro Max (github.com/nextlevelbuilder/ui-ux-pro-max-skill) e do 21st.dev (21st.dev/mcp). Guia escrito pela Oficina do BirutIA.

Oficina do BirutIA - material gratuito. Conferido em 08/12/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
