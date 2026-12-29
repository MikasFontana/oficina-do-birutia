# HyperFrames da HeyGen: vídeo como código

Um HTML vira MP4: o HyperFrames transforma código em vídeo e o Claude escreve por você. Veja o que é grátis de verdade, o que é crédito e os requisitos.

E se o seu vídeo fosse uma página HTML? É essa a ideia do HyperFrames, da HeyGen (a empresa dos avatares de inteligência artificial): você descreve o vídeo, ele vira um arquivo HTML com tempo, texto e animação marcados no código, e esse HTML é renderizado como MP4. Quer mudar o título, acelerar um corte ou trocar a legenda? Muda uma linha, renderiza de novo.

A pegadinha vem logo: "grátis" vale para o núcleo aberto, que roda no seu computador. O editor pronto da HeyGen, o HyperFrames Studio, trabalha com créditos e plano pago. Neste guia a conta vem separada, sem letra miúda.

## Antes de começar

Tudo aqui foi conferido no repositório oficial heygen-com/hyperframes no GitHub em 29/12/2026 (github.com/heygen-com/hyperframes). O núcleo é código aberto na licença Apache 2.0, sem taxa por render e sem trava de uso comercial, segundo o próprio repositório. O Studio tem plano grátis com créditos — conta nova na web recebe até 20.000 créditos uma única vez — e plano Pro de US$ 25/mês com 25.000 créditos/mês e modelos extras de vídeo, imagem, voz e música. Preço e crédito mudam: confira na fonte antes de assinar.

Para rodar no seu PC você precisa de Node.js 22.19 ou mais novo e FFmpeg instalados. E precisa de um agente de código (Claude Code, Codex, Cursor e afins) ou saber mexer em HTML na mão.

## Como funciona, em 3 passos

### 1. Escreve

A composição é um HTML comum. Cada elemento carrega atributos de tempo: data-start (quando entra), data-duration (quanto fica) e data-track-index (em qual trilha). Animação pode vir de CSS, GSAP, Lottie, Three.js e outras bibliotecas — sem React e sem formato de timeline fechado.

### 2. Prévia

O arquivo abre e toca no navegador. Você confere quadro, texto e tempo antes de renderizar.

### 3. Render

O renderizador captura quadro a quadro num Chrome sem janela e codifica com FFmpeg. Mesmo código, mesmo vídeo, toda vez — é o que eles chamam de render determinístico.

## Jeito recomendado: pedir ao Claude Code

O HyperFrames publica 10 skills para agentes de código; o conjunto principal (core) tem 6: /hyperframes, /hyperframes-cli, /hyperframes-registry, /media-use, /reverse-any-video e /style-sampling. Instale uma vez, na pasta do seu projeto de vídeo:

### Pedido: Comando

```
npx skills add heygen-com/hyperframes
```

No seletor, escolha o grupo Core Skills. Sem seletor (script ou automação):

### Pedido: Comando

```
npx hyperframes skills update
```

No Claude Code também dá para instalar como plugin versionado:

### Pedido: Comando

```
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
```

Depois é pedir em palavras. Pedido pronto para testar:

### Pedido: Pedido

```
Usando /hyperframes, crie uma intro de 10 segundos em 1080x1920: título grande entrando com fade, fundo escuro roxo, uma linha laranja embaixo e música de fundo baixinha. Me mostre a prévia antes de renderizar o MP4.
```

Pedido pronto para legenda animada:

### Pedido: Pedido

```
Usando /hyperframes, pegue este vídeo meu, adicione legendas animadas palavra a palavra no estilo rede social e renderize em MP4 vertical. Não mude o áudio original.
```

## Jeito manual: linha de comando

### Pedido: Comando

```
npx hyperframes init meu-video
cd meu-video
npx hyperframes preview
npx hyperframes render
```

preview abre a prévia no navegador; render gera o MP4. Requisitos de novo: Node.js 22.19+ e FFmpeg.

## O que dá para fazer

- Legendas animadas e texto sobre o seu vídeo gravado.
- Explainer sem aparecer: do tema ou roteiro para o episódio.
- Motion graphics com código, no lugar de After Effects, reaproveitável em lote.
- Remake: reconstruir um vídeo como projeto editável (/reverse-any-video) — use só com material seu ou autorizado.
- Vídeo de lançamento a partir do site da empresa, gráfico animado e mapa.
- Catálogo de blocos prontos: cerca de 450 blocos e componentes (transições, títulos, legendas, gráficos) instaláveis como código editável, segundo o repositório em 29/12/2026.
Exemplo de bloco do catálogo:

### Pedido: Comando

```
npx hyperframes add data-chart
```

## Grátis x pago, sem confusão

Grátis de verdade — núcleo aberto: framework, CLI, skills e render local, licença Apache 2.0, sem taxa por render. O custo é o seu computador trabalhando e, se usar agente pago (como o Claude), a assinatura dele.

Com créditos — HyperFrames Studio: editor no navegador e aplicativo para Mac, Windows e Linux, com agente embutido e conta HeyGen. Plano grátis existe; conta nova na web recebe até 20.000 créditos uma vez. O Pro custa US$ 25/mês (25.000 créditos/mês e modelos extras), conferido em 29/12/2026. Crédito acaba: quando acabar, ou espera, ou assina.

Beta: também há conexão para fazer vídeo dentro de chats (Claude, ChatGPT e Grok), marcada como beta no repositório — condições podem mudar e o ChatGPT citado é só para espaços Business, Enterprise e Edu.

## Avisos

"Grátis" sem ressalva é isca: o aberto é grátis; o Studio pronto é crédito e assinatura.

Render local exige Node.js 22.19+ e FFmpeg e consome a sua máquina — vídeo longo demora e esquenta o PC.

Sem agente de código, você precisa ler e ajustar HTML. Com agente, confira o resultado quadro a quadro antes de publicar.

Skill de comunidade não é skill oficial: o repositório separa as da comunidade e manda revisar antes de usar. Skill pode rodar código com as suas permissões.

Remake de vídeo alheio tem direito autoral no meio: refaça só o que é seu ou autorizado.

Números deste guia (10 skills, 6 no core, ~450 blocos, créditos e preço do Pro) valem para a conferência de 29/12/2026.

## Checklist final

- [ ] Decidi o caminho: núcleo aberto no meu PC ou Studio com créditos
- [ ] Instalei Node.js 22.19+ e FFmpeg (se for render local)
- [ ] Instalei as skills core uma vez, na pasta do projeto
- [ ] Pedi um vídeo curto de teste e vi a prévia antes do render
- [ ] Conferi o MP4 quadro a quadro antes de publicar
- [ ] Anotei quanto de crédito gastei, se usei o Studio
## Quem fez

Guia da Oficina do BirutIA. Fontes oficiais conferidas em 29/12/2026: repositório github.com/heygen-com/hyperframes (README, licença Apache 2.0, requisitos, skills, Studio e preço do Pro) e documentação em hyperframes.heygen.com.

Oficina do BirutIA - material gratuito. Conferido em 29/12/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
