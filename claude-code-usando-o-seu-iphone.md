# O Claude Code usando o seu iPhone pelo Mac

Um projeto aberto usa o Espelhamento do iPhone do Mac para o agente abrir apps, tocar e digitar no seu celular de verdade. Veja como instalar, pedidos de teste e como bloquear apps sensíveis.

O mirroir-mcp (GitHub jfarcand/mirroir-mcp, licença Apache 2.0) deixa o Claude Code usar o seu iPhone: ele enxerga a tela do celular pelo Espelhamento do iPhone do Mac e toca, desliza e digita por você. Segundo o projeto, não precisa de modo de desenvolvedor, Xcode nem instalar nada no iPhone.

Exige um Mac com macOS 15 ou mais novo. Nós usamos Windows e não testamos: este guia segue o repositório oficial.

## Para que serve

- Testar um app que você está criando, tela por tela, com prints.
- Repetir tarefas chatas no celular, como criar eventos ou preencher cadastros.
## Passo a passo

### 1. Ligue o Espelhamento do iPhone

No Mac, abra o app Espelhamento do iPhone e conecte o celular.

### 2. Instale pelo próprio agente

### Pedido: Instalar o mirroir-mcp

```
Configure o mirroir-mcp seguindo o guia oficial: https://github.com/jfarcand/mirroir-mcp/blob/main/docs/onboarding.md. Me mostre cada comando antes de rodar e, no fim, leia o que aparece na tela do meu iPhone.
```

Quem prefere o terminal pode usar npx -y mirroir-mcp install e depois npx -y mirroir-mcp doctor, que mostra o que falta.

### 3. Libere as permissões do Mac

No primeiro uso, o macOS pede Gravação de Tela e Acessibilidade. As duas precisam estar liberadas.

### 4. Bloqueie apps sensíveis antes de tudo

O repositório explica como montar uma lista de apps proibidos. Coloque banco, carteira, e-mail de trabalho e redes do seu negócio.

### 5. Teste com algo inofensivo

### Pedido: Primeiro teste

```
Abra o Calendário do meu iPhone e crie um evento chamado "Teste" amanhã às 15h. Pare e me mostre antes de salvar.
```

### Pedido: Testar o meu app

```
Abra o meu app no Expo Go, teste a tela de login com o usuário de teste e tire um print depois de cada passo.
```

## Avisos

O agente usa os apps que já estão logados no celular: ele pode fazer tudo o que você faria com o dedo. Acompanhe as primeiras vezes de perto.

Nunca deixe o agente mexer em banco, pagamentos ou mensagens sem você olhando.

## Checklist final

- [ ] Mac com macOS 15 ou mais novo
- [ ] Permissões liberadas
- [ ] Apps sensíveis bloqueados
- [ ] Primeiro teste inofensivo
## Quem fez

mirroir-mcp de jfarcand (github.com/jfarcand/mirroir-mcp, licença Apache 2.0), conferido no GitHub em 28/11/2026. Guia escrito pela Oficina do BirutIA, sem teste em Mac.

Oficina do BirutIA - material gratuito. Conferido em 28/11/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
