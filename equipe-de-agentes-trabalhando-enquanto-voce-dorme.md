# Equipe de agentes no Claude Code: trabalho pronto enquanto você dorme

Um orquestrador que distribui e subagentes com função própria (pesquisa, escrita e revisão), rodando no horário que você marcar. Os pedidos para montar a equipe, agendar a rotina e acordar com tudo numa pasta de revisão.

Um chat só, fazendo tudo em sequência, enche o contexto e começa a errar no detalhe. A saída é dividir o trabalho como numa equipe: um orquestrador (a conversa principal do Claude Code) distribui as tarefas e os subagentes executam. Cada subagente tem as próprias instruções e o próprio contexto, trabalha em paralelo e devolve só o resultado. Assim a conversa principal fica limpa.

Exemplos do que dá para acordar pronto:

- e-mails resumidos e respostas rascunhadas (nunca enviadas sozinhas);
- a agenda do dia organizada;
- a pesquisa de concorrentes;
- os posts da semana esperando revisão.
## Passo a passo

### 1. Crie uma pasta para a equipe

Por exemplo, equipe-da-madrugada, com uma subpasta revisao. Abra o Claude Code nela.

### 2. Crie os três subagentes

No Claude Code, o comando /agents abre o gerenciador de subagentes. Também dá para pedir:

### Pedido: Criar a equipe

```
Crie três subagentes deste projeto em .claude/agents/:
1. pesquisa: busca informação atual e anota a fonte de cada dado;
2. escrita: transforma a pesquisa em textos no meu tom, sem inventar nada que não esteja na pesquisa;
3. revisao: confere cada número, preço, data e link na fonte oficial, corrige o que estiver errado e lista o que corrigiu.
Dê a cada um só as ferramentas de que precisa. Depois me mostre os três arquivos.
```

### 3. Teste à mão antes de agendar

### Pedido: Rodada de teste

```
Use os subagentes pesquisa, escrita e revisao para preparar [tarefa, por exemplo: 3 posts sobre o assunto X]. Rode a pesquisa primeiro, depois a escrita e por último a revisão. Salve tudo em revisao/ com a data de hoje e um relatório de três partes: feito, corrigido e pendente.
```

Leia o relatório. Se algo saiu fraco, ajuste as instruções do subagente certo, não a equipe inteira.

### 4. Agende a rotina

Quando a rodada de teste estiver boa, agende o mesmo pedido para a madrugada. No Claude Code, o comando /schedule cria uma rotina que roda na nuvem no horário marcado; no app do Claude para computador também há tarefas agendadas. Os nomes e os planos que liberam cada recurso mudam, então confira na documentação oficial do Claude Code.

### Pedido: Agendar

```
Agende a rodada de teste para rodar todo dia às 3h. Se algum subagente falhar, registre o erro no relatório em vez de parar. Nunca publique, envie e-mail ou apague nada: tudo fica em revisao/ esperando a minha aprovação.
```

### 5. De manhã, revise e aprove

Abra a pasta revisao, leia o relatório e só então publique ou envie.

## Ideias de equipe

- Caixa de entrada: um subagente resume os e-mails da noite, outro rascunha as respostas, o revisor confere nomes e valores (precisa do conector do Gmail ligado).
- Concorrência: um pesquisa o que os concorrentes postaram, outro compara com os seus posts, o revisor confere os links.
- Conteúdo da semana: pesquisa de assunto, roteiro de 5 posts e revisão de fatos.
## Avisos

Agente alucina: o revisor existe porque preço, data e link mudam. Mesmo assim, a última palavra é sua.

Rotina agendada gasta o seu limite de uso enquanto você dorme. Comece com uma rodada por dia.

Dados de clientes são dados pessoais (LGPD). Não deixe a equipe enviar nada para fora sem a sua aprovação.

## Checklist final

- [ ] Criei a pasta e a subpasta de revisão
- [ ] Criei os três subagentes
- [ ] Rodei um teste à mão
- [ ] Agendei a rotina sem permissão para publicar ou enviar
- [ ] Revisei o relatório antes de usar
## Quem fez

Método da Oficina do BirutIA, a partir da equipe que usamos para escrever e conferir os guias deste site. Recursos do Claude Code (subagentes e rotinas agendadas) conforme a documentação oficial da Anthropic.

Oficina do BirutIA - material gratuito. Conferido em 29/11/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
