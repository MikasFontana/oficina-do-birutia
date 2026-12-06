# Peças 3D pedindo ao Claude (SolidCraft)

O SolidCraft é um programa de modelagem 3D de código aberto que se liga ao Claude Code. Descreva a peça, confira as medidas e exporte o arquivo para a impressora 3D. Veja o passo a passo e os limites.

O SolidCraft (repositório tangency-labs/solidcraft, licença Apache 2.0) é um programa de modelagem 3D paramétrica de código aberto, escrito em Rust. Você desenha um esboço, define as medidas e, quando muda uma dimensão, o modelo se refaz. Ele roda no computador, no navegador e por linha de comando, e tem um servidor MCP que permite a um assistente de IA, como o Claude Code, modelar peças por você.

Os formatos de saída incluem STL e 3MF (usados na impressão 3D) e STEP.

O próprio projeto descreve o programa como "inicial, mas utilizável para peças simples". Para peças que vão suportar peso ou encaixar com precisão, confira as medidas com um paquímetro e imprima um teste antes.

## Passo a passo

### 1. Experimente sem instalar

O projeto oferece uma versão no navegador, sem instalação. Acesse pelo site oficial indicado no repositório (github.com/tangency-labs/solidcraft) e abra um exemplo para ver como o histórico de operações funciona.

### 2. Instale no computador

Baixe somente pelos links do repositório oficial. No Windows, o README avisa que os arquivos ainda não são assinados, então o SmartScreen pode alertar: nesse caso, escolha Mais informações e depois Executar assim mesmo, mas só se você baixou da página oficial.

### 3. Ligue ao Claude Code

O README traz o comando abaixo. Se o terminal não encontrar o programa (instaladores mais antigos do Windows não o põem no PATH), use o caminho completo do arquivo solidcraft-cli.exe, que fica por padrão na pasta SolidCraft, dentro da pasta de programas do Windows.

### Pedido: Conectar o SolidCraft

### Pedido: Conectar o SolidCraft

```
claude mcp add solidcraft -- solidcraft-cli mcp
```

O servidor funciona sozinho ou, com a opção --connect, controla o aplicativo aberto para você acompanhar a modelagem na tela.

### 4. Descreva a peça

Seja específico com medidas, ângulos e uso. Peça para o Claude conferir as dimensões no final.

### Pedido: Primeira peça

### Pedido: Primeira peça

```
Modele um suporte de celular para mesa: base de 8 cm por 10 cm, apoio inclinado em 60 graus, altura de 15 cm, bordas arredondadas e uma abertura para o cabo de carregar. Ao final, liste as medidas externas da peça.
```

### 5. Confira e exporte

Gire o modelo, confira as medidas e peça a exportação no formato que o seu fatiador (programa da impressora) aceita, normalmente STL ou 3MF.

### Pedido: Exportar

### Pedido: Exportar

```
Exporte a peça em STL e em 3MF e me diga onde os arquivos foram salvos.
```

## Cuidados importantes

Medidas de IA precisam de conferência. Compare com a peça real (por exemplo, o celular e o cabo) antes de imprimir.

Comece por peças simples. Itens que sustentam peso, calor ou segurança precisam de projeto profissional.

Baixe apenas pela página oficial do projeto.

## Checklist final

- [ ] Testei primeiro no navegador
- [ ] Baixei pelo repositório oficial
- [ ] Conferi as medidas antes de imprimir
- [ ] Fiz uma impressão de teste menor
## Quem fez

SolidCraft (github.com/tangency-labs/solidcraft). Guia escrito pela Oficina do BirutIA.

Oficina do BirutIA - material gratuito. Conferido em 06/12/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
