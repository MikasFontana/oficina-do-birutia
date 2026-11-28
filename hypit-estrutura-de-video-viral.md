# Hypit: a estrutura de um vídeo viral, com o seu conteúdo

Uma skill aberta para o Claude Code que lê um vídeo de referência e monta o mesmo ritmo de cortes, legendas e efeitos para o seu produto. Veja como instalar, quanto custa e onde está o limite do direito de imagem.

Todo mundo já viu um Reels que "pegou" e pensou: queria um desse para o meu negócio. O Hypit é uma skill aberta para o Claude Code (e outros agentes, como o Codex) que faz exatamente isso: você entrega o vídeo de referência e ele monta o esqueleto dele, com cortes, legenda palavra por palavra, imagens de apoio e efeitos. Depois você troca o conteúdo pelo seu. Está no GitHub em hypit-ai/hypit.

A regra de ouro: copie a estrutura, nunca a pessoa. Ritmo, tipo de corte e estilo de legenda podem. Rosto, voz e música de outra pessoa, não.

## O que dá para fazer

- Modelar um vídeo que funcionou: mesmo ritmo, com o seu gancho, o seu produto e o seu idioma.
- Várias versões de uma vez: só as partes que mudam são refeitas.
- Começar sem referência: descreva o vídeo ("um ranking com o meu produto no topo") e ele monta.
- Sem IA de vídeo paga: dá para pedir um vídeo só com legenda, animação e visual feitos em código.
## Passo a passo

### 1. Tenha o Claude Code e o Node.js

O Hypit roda dentro do Claude Code, no computador. O README pede o Node.js atualizado.

### 2. Instale a skill

O jeito mais simples é pedir ao próprio Claude Code:

### Pedido: Instalar o Hypit

```
Instale a skill do repositório https://github.com/hypit-ai/hypit. Antes, leia o README e a licença e me diga, em português simples: o que ela instala, se pede chave de API e o que pode gerar custo.
```

Quem prefere o terminal pode usar o comando indicado no README:

`

npx skills add hypit-ai/hypit -g

`

### 3. Peça o primeiro vídeo

Com referência (um vídeo que você baixou com autorização ou gravou):

### Pedido: Modelar a estrutura

```
/hypit Use este vídeo como referência de estrutura: [caminho do arquivo]. Mantenha o ritmo dos cortes, o estilo da legenda e as animações, mas troque todo o conteúdo pelo meu produto: [descreva]. Não use rosto, voz nem música do vídeo original.
```

Sem referência e sem custo de IA de vídeo:

### Pedido: Vídeo só com código

```
/hypit Faça um vídeo vertical de 30 segundos com legenda animada e visual feito em código, sem chamar nenhum modelo pago de vídeo, imagem ou voz. Tema: [tema].
```

### 4. Revise antes de postar

Assista inteiro, confira a legenda e troque qualquer elemento que não seja seu.

## Quanto custa

- O Hypit é grátis, sem mensalidade nem marca d'água, segundo o README.
- O resto cobra à parte: o Claude Code e qualquer serviço de vídeo, imagem ou voz que você conectar têm conta e cobrança próprias.
- Licença: é uma versão modificada da Apache 2.0. Usar para o seu negócio e para clientes é permitido; vender a ferramenta ou oferecê-la como serviço pede licença comercial. Leia o arquivo LICENSE do repositório.
## Avisos

Direito de imagem e direito autoral: nunca use o rosto, a voz ou a música de alguém sem autorização por escrito. Isso pode derrubar o post e até a conta.

Música só de biblioteca liberada para uso comercial ou da própria rede social.

Nunca deixe chave de API dentro de uma pasta que vai para o GitHub.

## Checklist final

- [ ] Li o README e a licença
- [ ] Usei a referência só como estrutura
- [ ] Gravei ou usei material que é meu
- [ ] Revisei o vídeo inteiro antes de postar
## Quem fez

Skill Hypit (github.com/hypit-ai/hypit), conferida no GitHub em 28/11/2026. Guia escrito pela Oficina do BirutIA.

Oficina do BirutIA - material gratuito. Conferido em 28/11/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
