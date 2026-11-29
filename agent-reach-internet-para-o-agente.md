# Agent Reach: o seu agente lendo YouTube, GitHub, Reddit e mais

Um projeto aberto que dá ao Claude Code acesso de leitura a várias plataformas com um comando só. Veja como instalar, o que funciona sem login e por que usar conta secundária nas redes.

O Claude Code já pesquisa na web, mas trava em muita coisa: legenda de vídeo do YouTube, conversas do Reddit, discussões no GitHub. O Agent Reach (GitHub Panniantong/Agent-Reach, licença MIT) instala e testa as ferramentas por trás de cada plataforma, e o agente passa a ler tudo com um comando só.

Segundo o projeto, ele trabalha só em leitura: busca e lê, sem postar, curtir, comentar ou mandar mensagem.

## O que funciona sem login

- YouTube: dados, busca e legendas.
- GitHub: repositórios, issues e pull requests.
- Web: busca e leitura de páginas.
- Mais duas plataformas chinesas de vídeo e fórum.
Reddit, LinkedIn, X, Facebook e Instagram também aparecem, mas pedem login e alguns estão marcados como experimentais pelo próprio autor: podem parar a qualquer momento.

## Passo a passo

### 1. Peça a instalação ao Claude Code

O guia oficial foi feito para o agente seguir. Envie:

### Pedido: Instalar o Agent Reach

```
Instale o Agent Reach seguindo o guia oficial: https://raw.githubusercontent.com/Panniantong/Agent-Reach/main/docs/install.md. Antes de rodar cada comando, me mostre o que ele faz. Use só o endereço do GitHub, nunca o pacote "agent-reach" do PyPI.
```

Se ele pedir para instalar o uv (o instalador que o projeto usa), pode autorizar: não precisa de senha de administrador.

### 2. Leia o relatório

No fim, o agente mostra o que já funciona e o que dá para ativar depois.

### 3. Faça um teste sem login

### Pedido: Primeiro teste

```
Use o Agent Reach para ler o README de https://github.com/Panniantong/Agent-Reach e me resuma em 5 pontos, em português.
```

### 4. Use para pesquisar conteúdo

### Pedido: Pesquisa de pauta

```
Use o Agent Reach para pesquisar no YouTube e no GitHub sobre [tema]. Me entregue 10 fontes com link e a ideia principal de cada uma em uma frase. Não invente nada que não esteja na fonte e não guarde nome nem dado de quem comentou.
```

### 5. Para tirar tudo depois

Diga ao agente "desinstala o Agent Reach". Ele lista o que vai apagar e espera o seu sim.

## Avisos

Pacote falso: o autor avisa que o "agent-reach" do PyPI não é dele, e que o projeto não tem moeda, token nem carteira. Ofertas assim com o nome dele são golpe.

Conta secundária: nas redes que pedem login, use uma conta reserva. Nunca a do seu negócio, de anúncios ou de loja: a plataforma pode restringir contas com acesso automático.

Termos de uso: a licença cobre o código, não o uso das redes. X, LinkedIn e Reddit proíbem coleta automática sem autorização. Fique nos canais sem login sempre que der.

Instruções escondidas: posts e páginas podem trazer comandos disfarçados para a IA. Mantenha a aprovação de comandos ligada no Claude Code.

LGPD: nome e comentário de outra pessoa são dados pessoais, mesmo públicos. Para pauta, guarde só a ideia e o link.

## Checklist final

- [ ] Instalei pelo endereço do GitHub
- [ ] Testei sem login
- [ ] Usei conta secundária onde pedia login
- [ ] Deixei a aprovação de comandos ligada
## Quem fez

Agent Reach de Panniantong (github.com/Panniantong/Agent-Reach, licença MIT), conferido no GitHub em 28/11/2026. Guia escrito pela Oficina do BirutIA. Este guia não substitui orientação jurídica.

Oficina do BirutIA - material gratuito. Conferido em 28/11/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
