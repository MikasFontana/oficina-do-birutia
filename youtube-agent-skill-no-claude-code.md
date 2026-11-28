# Um time de YouTube dentro do Claude Code

Onze skills abertas que escrevem roteiro, gancho, título, capítulos, descrição e Shorts no Claude Code. Instalamos, testamos e mostramos por onde começar.

O YouTube Agent é um pacote de 11 skills para o Claude Code que ajuda em cada etapa de um vídeo: planejar, escrever o roteiro, criar o gancho dos primeiros segundos, pensar título e capa, marcar capítulos, escrever a descrição e tirar Shorts. Está no GitHub em Jakeschincariol/youtube-agent-skill, com licença MIT. Nós instalamos e testamos aqui na Oficina.

As skills não entram na sua conta do YouTube. Elas escrevem e analisam; quem sobe o vídeo e publica é você.

## As 11 skills

- yt-plan: planeja a ideia e o formato do vídeo.
- yt-script: escreve o roteiro falado, com opções de gancho e uma nota para cada uma.
- yt-viral: procura ângulos com mais chance de chamar atenção.
- yt-package: título e ideia de capa, pensados juntos.
- yt-seo: descrição e palavras-chave.
- yt-chapters: capítulos com os tempos do vídeo.
- yt-retention: aponta onde o público pode desistir de assistir.
- yt-edit: sugestões de corte e ritmo para a edição.
- yt-shorts: escolhe trechos que viram Shorts.
- yt-comment: ajuda a responder comentários.
- yt-audit: analisa um canal ou um vídeo já publicado.
## Passo a passo

### 1. Tenha o Claude Code instalado

As skills rodam dentro do Claude Code, no computador.

### 2. Instale o pacote

Abra o Claude Code numa pasta qualquer e peça:

### Pedido: Instalar as skills

```
Instale as skills do repositório https://github.com/Jakeschincariol/youtube-agent-skill na minha pasta de skills do Claude Code. Antes de copiar, leia o código e me diga se alguma skill acessa a internet, pede senha ou apaga arquivos.
```

Depois feche e abra o Claude Code de novo, para as skills aparecerem.

### 3. Ensine o seu jeito de falar

As skills leem um arquivo chamado voice.md com o seu estilo. Peça ao Claude para montar o seu:

### Pedido: Criar o meu voice.md

```
Crie o meu arquivo voice.md para as skills yt-*. Faça uma pergunta por vez sobre: quem é o meu público, como eu falo (formal ou descontraído), palavras que eu uso e evito, e como eu costumo abrir e fechar os vídeos. No fim, mostre o arquivo para eu aprovar.
```

### 4. Comece pelo roteiro

### Pedido: Primeiro roteiro

```
/yt-script Ideia do vídeo: [sua ideia]. Público: [quem]. Duração: [tempo]. Quero 3 opções de gancho com a nota de cada uma e, depois, o roteiro falado da melhor.
```

### 5. Feche o pacote do vídeo

Com o vídeo pronto, use /yt-package (título e capa), /yt-chapters (capítulos), /yt-seo (descrição) e /yt-shorts (cortes curtos).

## Dicas

- Use uma skill por vez e revise antes de passar para a próxima.
- As notas de gancho são uma estimativa da ferramenta, não uma garantia de visualizações.
## Avisos

Revise títulos e descrições: promessa exagerada pode ser punida pelas regras do YouTube.

Se usar voz ou imagem feitas por IA, marque o vídeo como conteúdo alterado ou sintético no YouTube Studio.

## Checklist final

- [ ] Li o código antes de instalar
- [ ] Criei o meu voice.md
- [ ] Revisei roteiro, título e descrição
- [ ] Marquei conteúdo sintético, quando houver
## Quem fez

Skills de Jake Schincariol (github.com/Jakeschincariol/youtube-agent-skill, licença MIT). Guia escrito pela Oficina do BirutIA.

Oficina do BirutIA - material gratuito. Conferido em 28/11/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
