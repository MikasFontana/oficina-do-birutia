# Instagram ligado ao Claude sem arriscar a sua conta

Três caminhos para o Claude ler as suas métricas do Instagram, ajudar a agendar e analisar posts, do mais fácil ao mais técnico, sempre pelo login oficial da Meta e nunca entregando a sua senha.

Dá para o Claude analisar o seu Instagram e dizer qual Reels trouxe mais seguidores, qual post salvaram mais e o que parar de fazer. O cuidado é o caminho: a Meta não tem um conector oficial do Instagram para o Claude, então tudo passa por ferramentas parceiras ou pela API oficial dela.

Regra de ouro: nunca use um app que pede a senha do Instagram. Conexão segura sempre abre a tela de login da própria Meta.

## Antes de tudo

- Sua conta precisa ser profissional (comercial ou criador de conteúdo). Mude em Configurações, Tipo de conta e ferramentas.
- No Claude, os conectores ficam em Configurações, Conectores.
## Caminho 1 · O mais fácil: uma ferramenta de agendamento com conector

Ferramentas como o Metricool conectam o Instagram pela Meta e oferecem conector para o Claude.

1. Crie a conta na ferramenta e conecte o Instagram profissional lá dentro.

2. No Claude, vá em Conectores e procure pelo nome dela. Se não aparecer, a ferramenta costuma mostrar um link para "adicionar conector personalizado".

3. Faça login, aprove as permissões e teste:

### Pedido: Desempenho dos Reels

```
Mostre o desempenho dos meus últimos 10 Reels: alcance, salvamentos e seguidores ganhos. Diga qual foi o melhor e por quê.
```

## Caminho 2 · Só leitura, para relatórios

Existem serviços de relatório que geram um endereço de conector (MCP) para colar no Claude, em "Adicionar conector personalizado". Bom para quem quer análise e não quer que nada seja publicado.

## Caminho 3 · O técnico: API oficial da Meta

É o único caminho para respostas automáticas de mensagens. Exige criar um app em developers.facebook.com, gerar um token de acesso e, para mensagens, passar pela revisão da Meta. Depois, o Claude Code pode usar a API:

### Pedido: Análise pela API

```
Use a Instagram Graph API com o token salvo na variável INSTAGRAM_TOKEN. Liste os meus últimos 20 Reels com alcance, salvamentos e seguidores ganhos, ordene por seguidores ganhos e diga quais 3 formatos eu devo repetir. Nunca mostre o token na tela.
```

## Pedido para depois de conectado

### Pedido: Plano do mês

```
Analise os meus posts dos últimos 30 dias: qual trouxe mais seguidores, qual teve mais salvamentos e qual eu deveria parar de fazer. Termine com 3 ideias de conteúdo baseadas no que funcionou.
```

## Avisos

Quem tem o token controla a conta: nunca mostre em print ou vídeo. Se vazar, gere outro na hora.

Automação fora das regras da Meta (robôs de curtida, seguir e deixar de seguir) pode bloquear a conta.

Agendar e publicar sempre com a sua revisão antes.

## Checklist final

- [ ] Conta profissional
- [ ] Conectei pelo login oficial da Meta
- [ ] Nunca entreguei a senha
- [ ] Revisei antes de publicar
## Quem fez

Guia escrito pela Oficina do BirutIA a partir das opções disponíveis em 28/11/2026. Conectores e permissões mudam: confira na tela de cada ferramenta.

Oficina do BirutIA - material gratuito. Conferido em 28/11/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
