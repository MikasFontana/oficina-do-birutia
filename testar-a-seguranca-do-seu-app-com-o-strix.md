# Testar a segurança do seu app com o Strix

O Strix usa agentes de IA que atacam o seu próprio aplicativo em um ambiente isolado para achar falhas e provar que elas existem. Veja o preparo, o primeiro teste e as regras para fazer isso com segurança e dentro da lei.

O Strix (repositório usestrix/strix, licença Apache 2.0) é uma ferramenta de código aberto em que agentes de IA agem como um testador de invasão: executam o seu aplicativo, procuram falhas e tentam comprová-las com uma demonstração real. O resultado traz o que foi achado e como corrigir.

Ele roda no seu computador com Docker e com a chave de um provedor de IA à sua escolha. O projeto também vende uma versão em nuvem e uma versão empresarial, mas a versão aberta é gratuita.

Use apenas em aplicativos seus ou com autorização por escrito de quem os administra. Testar sistema de terceiros sem permissão pode configurar crime. Este guia é para quem criou um aplicativo com ajuda de IA e quer saber se ele está exposto.

## Passo a passo

### 1. Reúna o que precisa

- Docker instalado e em execução
- A chave de um provedor de IA compatível (a lista está na documentação do projeto). O consumo da IA é cobrado pelo provedor, e um teste completo pode usar muitos tokens
- Uma cópia do seu aplicativo, nunca a versão em produção
### 2. Instale

O README indica um instalador de terminal. Leia o script antes de rodar e confira o passo a passo atual em docs.strix.ai, principalmente se você usa Windows.

### Pedido: Instalar

### Pedido: Instalar

```
curl -sSL https://strix.ai/install | bash
```

### 3. Configure o provedor de IA

No Quick Start do README, defina as duas variáveis de ambiente: o modelo que será usado e a chave do provedor. Não escreva a chave em arquivos do projeto e não a compartilhe.

### 4. Rode o primeiro teste na cópia

Na primeira execução, ele baixa a imagem do ambiente isolado. Os resultados ficam na pasta strix_runs/.

### Pedido: Primeiro teste

### Pedido: Primeiro teste

```
strix --target ./pasta-da-copia-do-app
```

### 5. Leia o relatório e corrija

Peça ao Claude ou ao ChatGPT para priorizar as falhas e propor a correção de uma por vez, e rode o teste de novo depois.

### Pedido: Corrigir com ajuda

### Pedido: Corrigir com ajuda

```
Aqui está o relatório de segurança do meu app. Liste as falhas da mais grave para a menos grave, explique cada uma em linguagem simples e proponha a correção da primeira, sem alterar nada além do necessário.
```

## Cuidados importantes

Teste somente o que é seu. Nunca aponte o Strix para sites ou sistemas de outras pessoas.

Use uma cópia do app, com dados fictícios. O teste executa ataques de verdade.

Observe o custo: acompanhe o consumo no painel do provedor de IA.

Falhas comuns em apps feitos com IA: chaves expostas no código, banco de dados sem proteção e login sem limite de tentativas.

## Checklist final

- [ ] O aplicativo é meu ou tenho autorização escrita
- [ ] Testei uma cópia com dados fictícios
- [ ] Defini um limite de gasto no provedor de IA
- [ ] Li o instalador antes de executá-lo
- [ ] Corrigi uma falha por vez e testei de novo
## Quem fez

Strix (github.com/usestrix/strix). Guia escrito pela Oficina do BirutIA.

Oficina do BirutIA - material gratuito. Conferido em 06/12/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
