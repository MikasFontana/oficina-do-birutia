# Craft Anything: estudar um programa e criar o seu com o Claude Code

Um projeto aberto que observa um site, app ou jogo, pede ao Claude Code uma versão nova e compara o resultado com o original. Veja como instalar, os dois modos e onde termina o uso responsável.

Sabe quando você vê um site ou um joguinho e pensa "eu queria um desse, só que meu"? O Craft Anything é um projeto aberto (GitHub storytold/craft-anything, licença Apache 2.0) que faz esse caminho em quatro etapas: estuda o original, pede ao Claude Code para construir uma versão nova, compara as duas e mostra o que ainda não bate. Depois você pede ajustes até ficar do seu jeito.

Ele serve para aprender e criar o seu, não para copiar a marca de ninguém. Logo, fotos e textos do original ficam de fora.

## Como ele trabalha

1. Estudar: tira prints do original em vários tamanhos de tela e anota layout, cores e fontes.

2. Construir: o Claude Code cria um projeto novo, na linguagem que você pedir.

3. Conferir: compara o resultado com o original e lista as diferenças.

4. Refinar: você testa e pede mudanças.

## Os dois modos

- Clean room (o padrão): trabalha só com o que um visitante vê. Não lê o código do original. É o modo indicado.
- Deep: usa todas as ferramentas, inclusive leitura de código. O próprio projeto indica esse modo só para uso privado, em programas seus.
## Passo a passo

### 1. Tenha o Claude Code instalado e com login feito

O Craft Anything usa o seu Claude Code, com a sua conta.

### 2. Instale pelo instalador pronto

Na página Releases do repositório há instalador para Windows (.msi) e Mac (.dmg). Baixe só de lá. Quem entende de Rust pode compilar pelo código, seguindo o README.

### 3. Ligue ao Claude Code e confira

No terminal, rode a configuração e depois o diagnóstico:

`

craft-anything-cli setup

`

`

craft-anything-cli doctor

`

O doctor avisa se falta alguma coisa.

### 4. Comece por algo seu ou simples

`

craft-anything-cli rebuild - "Um jogo da cobrinha simples" --rounds 1

`

Para um site, troque o - pelo endereço de um site seu. Os projetos ficam na pasta Documentos, em "Craft Anything", com os prints, o app gerado e cada comparação.

### 5. Peça ajuda ao Claude, se travar

### Pedido: Ajuda com o Craft Anything

```
Instalei o Craft Anything (github.com/storytold/craft-anything). Leia o README e me explique, um passo por vez e em português simples, como recriar o meu site [endereço] no modo clean room, trocando todas as imagens e textos por conteúdo novo.
```

## Avisos

Projeto em fase alfa: parte das funções ainda está incompleta. Teste em algo pessoal antes de usar com cliente.

Use só em programas seus ou que você tem permissão para examinar. Ele não burla login, proteção contra cópia nem anti-cheat.

Marca e direito autoral são protegidos por lei (Leis 9.279/1996 e 9.610/1998): recrie o funcionamento com material seu.

O modo clean room não é uma caixa de areia: o agente age com as permissões do seu computador.

## Checklist final

- [ ] Baixei do Releases oficial
- [ ] Rodei o doctor
- [ ] Usei o modo clean room
- [ ] Troquei logo, fotos e textos por material meu
## Quem fez

Projeto Craft Anything (github.com/storytold/craft-anything, licença Apache 2.0), conferido no GitHub em 28/11/2026. Guia escrito pela Oficina do BirutIA. Este guia é informativo e não substitui orientação jurídica.

Oficina do BirutIA - material gratuito. Conferido em 28/11/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
