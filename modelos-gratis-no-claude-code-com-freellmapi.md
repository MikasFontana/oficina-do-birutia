# Modelos gratuitos no Claude Code com o FreeLLMAPI

O FreeLLMAPI reúne os limites gratuitos de dezenas de provedores de IA atrás de um endereço único e se liga ao Claude Code. Veja como instalar, o que esperar e os cuidados com os seus dados.

O FreeLLMAPI (repositório tashfeenahmed/freellmapi, licença MIT) junta os planos gratuitos de dezenas de provedores de IA e os entrega por um único endereço. Quando o limite de um modelo acaba, ele troca sozinho para o próximo da fila. O próprio projeto informa que é compatível com o Claude Code, o Codex, o Gemini CLI, o Cursor e outros agentes de programação.

O que o projeto afirma (números dele, que mudam toda semana): cerca de 87 provedores gratuitos e mais de 1.300 modelos, somando bilhões de tokens por mês. Na prática, o que você recebe depende das chaves gratuitas que cadastrar.

O projeto se descreve como ferramenta para experimentação pessoal e aprendizado, não para produção. Não há modelos de ponta, o tempo de resposta varia e, no fim do dia, a qualidade tende a cair quando os limites diários dos melhores modelos acabam.

## Passo a passo

### 1. Prepare o computador

Escolha um caminho. No Windows, o mais simples é o aplicativo de desktop, que o README indica na Microsoft Store. No Mac, Linux ou servidor, use o Docker.

- Docker instalado (caminho do terminal)
- Node.js 20 ou mais novo, se for rodar pelo código
- Claude Code já instalado
### 2. Instale

No terminal com Docker, o README oferece este instalador de uma linha. Ele cria a pasta ~/freellmapi, gera uma chave de criptografia e inicia o contêiner. O README recomenda ler o script antes de rodar, e você deve seguir essa recomendação.

### Pedido: Instalar com Docker

### Pedido: Instalar com Docker

```
curl -fsSL https://freellmapi.co/install.sh | bash
```

### 3. Abra o painel e cadastre as chaves

Abra http://localhost:3001 no navegador. Na primeira visita, crie a conta do painel. Na página Keys, cole as chaves gratuitas que você gerou nos sites dos provedores (cada um tem a sua página de chaves, e a lista atualizada está em freellmapi.co/models). Ainda nessa página, você ajusta a ordem da fila de modelos.

### 4. Ligue ao Claude Code

O README traz um comando que configura o Claude Code sozinho: ele lê o catálogo, faz uma cópia da configuração atual e mescla a nova. O comando pede a chave unificada que aparece no topo da página Keys.

### Pedido: Ligar ao Claude Code

### Pedido: Ligar ao Claude Code

```
npx freellmapi setup-claude --url http://localhost:3001
```

### 5. Teste com uma tarefa pequena

Abra o Claude Code numa pasta de testes e peça algo simples, como criar uma página de uma tela. Observe qual modelo respondeu no painel do FreeLLMAPI.

### Pedido: Primeiro teste

### Pedido: Primeiro teste

```
Crie uma página HTML simples com o título "Teste" e um botão que muda a cor do fundo. Explique o que você fez em três frases.
```

## Cuidados importantes

Os seus pedidos passam por serviços gratuitos de terceiros. Não envie dados de clientes, senhas, contratos nem código sigiloso.

Planos gratuitos mudam sem aviso: modelos saem do ar e os limites são alterados. Confira a lista atual antes de depender de um modelo.

Guarde a chave de criptografia e o arquivo de configuração fora de pastas compartilhadas e fora do Git.

Cada provedor tem regras de uso próprias. O repositório traz uma revisão dessas regras para uso pessoal, e vale ler antes.

## Para desfazer

O programa guardou uma cópia da sua configuração anterior do Claude Code. Para remover o FreeLLMAPI, siga a seção de desinstalação do README do projeto e apague a pasta de dados que ele indica.

## Checklist final

- [ ] Li o instalador antes de executá-lo
- [ ] Cadastrei só chaves gratuitas minhas
- [ ] Testei numa pasta sem arquivos importantes
- [ ] Não enviei dados sigilosos
- [ ] Sei como desinstalar
## Quem fez

FreeLLMAPI (github.com/tashfeenahmed/freellmapi). Guia escrito pela Oficina do BirutIA.

Oficina do BirutIA - material gratuito. Conferido em 06/12/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
