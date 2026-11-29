# Skills que transformam o Claude Code em editor de vídeo

Cortar pausas, legendar, deixar na vertical, tirar cortes de um vídeo longo e modelar a estrutura de um Reels. Quatro skills abertas, o que cada uma faz e por qual começar.

Dá para editar vídeo só conversando com o Claude Code, sem abrir programa de edição. Quem faz o trabalho pesado são as skills: pacotes de instruções e ferramentas que o Claude aprende a usar. Reunimos quatro abertas, conferimos cada repositório e colocamos em ordem, da mais simples para a mais completa.

## Antes de começar

- Claude Code instalado no computador.
- FFmpeg, o motor de vídeo que quase todas usam. No Windows, peça ao Claude: "instale o FFmpeg com o winget".
- Node.js e Python, que algumas skills pedem.
## As quatro skills

### 1. FFmpeg Skill · comece por esta

Corta pausas, coloca legenda, deixa o vídeo na vertical e acerta o volume. Tudo no seu computador, sem nuvem e sem chave de API. GitHub kajisho5/ffmpeg-skill, licença MIT.

### Pedido: Primeira edição

```
Instale a ffmpeg-skill (github.com/kajisho5/ffmpeg-skill). Depois, no arquivo video.mp4: corte as pausas, deixe em 9:16, coloque legenda palavra por palavra e acerte o volume em -14 LUFS. Salve como video-editado.mp4 sem apagar o original.
```

### 2. Claude Shorts · vídeo longo vira cortes

Você entrega uma live, aula ou podcast e ele acha os melhores momentos e transforma em cortes curtos com legenda animada. GitHub AgriciDaniel/claude-shorts, licença MIT.

### 3. Ghost Editor · para quem grava falando para a câmera

Escolhe as melhores tomadas, põe a legenda fora do rosto e acrescenta gráficos e efeitos sonoros. Pede uma chave do Gemini na instalação. GitHub kurbaitaev/ghost-editor, licença MIT.

### 4. OpenMontage · modelar a estrutura de um Reels

Você entrega um vídeo de referência, ele separa gancho, ritmo e edição, e monta um vídeo sobre o seu tema com a mesma estrutura. GitHub OpenMontageInc/OpenMontage, licença AGPL 3.0 (leia antes de usar comercialmente).

## Como instalar qualquer uma

### Pedido: Instalar com segurança

```
Instale a skill do repositório [link do GitHub]. Antes, leia o README e me diga em português simples: o que ela instala, se pede chave de API, se envia algo para a internet e se apaga arquivos. Teste numa pasta separada.
```

## Dica

Quer imagem e vídeo gerados por IA, além da edição? Veja o nosso guia da Higgsfield no Claude (serviço pago).

## Avisos

Copie a estrutura de um vídeo, nunca o rosto, a voz ou a música de outra pessoa.

Skill roda comandos no seu computador: trabalhe sempre com cópia do vídeo.

Chave de API fica só no seu computador, nunca em conversa ou no GitHub.

Vídeo de cliente ou com dados pessoais: prefira a FFmpeg Skill, que não sobe nada para a nuvem.

## Checklist final

- [ ] FFmpeg instalado
- [ ] Comecei pela FFmpeg Skill
- [ ] Trabalhei com cópia do vídeo
- [ ] Li a licença antes de uso comercial
## Quem fez

FFmpeg Skill (kajisho5), Claude Shorts (AgriciDaniel), Ghost Editor (kurbaitaev) e OpenMontage (OpenMontageInc). Repositórios e licenças conferidos no GitHub em 28/11/2026. Curadoria da Oficina do BirutIA.

Oficina do BirutIA - material gratuito. Conferido em 28/11/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
