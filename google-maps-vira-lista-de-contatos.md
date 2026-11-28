# Uma busca no Google Maps vira planilha de contatos

Um programa aberto transforma uma busca como "dentista em Curitiba" em uma planilha com nome, telefone, site e avaliação. Veja como rodar, como pedir pelo Claude Code e as regras da LGPD para não virar spam.

Quem vende serviço para empresas locais conhece a rotina: abrir o Google Maps, procurar "academia no meu bairro" e anotar um por um. O Google Maps Scraper (GitHub gosom/google-maps-scraper, licença MIT) faz isso por você: percorre os resultados de uma busca e salva cada empresa em uma planilha, com nome, telefone, endereço, site, horário e avaliação.

Planilha de contatos não é licença para disparo em massa. A parte mais importante deste guia é a dos cuidados.

## Do que você precisa

- Docker instalado (é o jeito mais fácil de rodar o programa).
- Para pedir pelo Claude: o Claude Code e o Node.js.
## Passo a passo

### 1. Escreva as buscas

Crie um arquivo de texto com uma busca por linha, por exemplo dentista em Curitiba.

### 2. Rode pelo Claude Code (o caminho mais fácil)

O README tem uma skill pronta para agentes. Instale com:

`

npx skills add gosom/google-maps-scraper

`

Depois peça em português:

### Pedido: Primeira lista

```
Use a skill do google-maps-scraper para buscar "[tipo de empresa] em [cidade]", com profundidade 1 e sem coletar e-mails. Salve o CSV na pasta leads e me diga quantas empresas vieram, quantas têm site e quantas têm avaliação abaixo de 4.
```

### 3. Ou use a tela no navegador

O programa tem uma interface local. Peça ao Claude para rodar o comando do README com Docker e depois abra http://localhost:8080.

### 4. Filtre quem mais precisa de você

### Pedido: Separar oportunidades

```
Abra o CSV da pasta leads e separe as empresas sem site e as com avaliação abaixo de 4. Para cada uma, escreva uma linha sobre o que eu poderia oferecer, citando algo real dela (o site, as avaliações). Não escreva mensagens de disparo.
```

### 5. Contato um por um

Uma mensagem por empresa, personalizada, com saída fácil ("se não fizer sentido, é só me avisar que não mando mais"). Anote quem pediu para não receber.

## Avisos

LGPD: dado de empresa também é protegido quando identifica uma pessoa (o celular do dono, um e-mail com nome). Use só para contato comercial legítimo e apague quem pedir.

Termos do Google: coletar dados do Maps de forma automática pode ir contra os termos de uso do Google. A licença MIT cobre o código, não o uso dos dados.

Nada de spam: envio em massa sem consentimento queima o seu número de WhatsApp e o seu domínio de e-mail.

A opção de coletar e-mails vem desligada. Pense duas vezes antes de ligar.

## Checklist final

- [ ] Rodei no meu computador
- [ ] Filtrei antes de contatar
- [ ] Escrevi uma mensagem por empresa
- [ ] Anotei quem pediu para sair
## Quem fez

Google Maps Scraper de gosom (github.com/gosom/google-maps-scraper, licença MIT), conferido no GitHub em 28/11/2026. Guia escrito pela Oficina do BirutIA. Este guia é informativo e não substitui orientação jurídica.

Oficina do BirutIA - material gratuito. Conferido em 28/11/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
