# Ensine o Claude a criar vídeos no seu estilo

O método que usamos para criar os vídeos da Oficina: estudar uma referência, montar uma biblioteca de objetos, dar memória ao projeto e deixar o Claude animar no tempo da sua voz. Com os pedidos prontos e um kit grátis para baixar.

Este é o método que usamos para criar os vídeos da Oficina do BirutIA sem abrir um editor de vídeo. O Claude escreve as cenas em código, o Remotion transforma o código em vídeo, e a voz marca o tempo de cada palavra. O segredo não é um pedido mágico: é ensinar o Claude uma vez e salvar o que ele aprendeu.

Baixe o kit com o modelo de instruções, a biblioteca de objetos, os pedidos prontos e os comandos da folha de contato:

## O que você precisa

- Claude Code, que é o Claude trabalhando direto numa pasta do seu computador. Ele pede um plano pago do Claude: confira o seu.
- Remotion, o programa que transforma código em vídeo. É livre para uso individual e de equipes pequenas; leia a licença antes de usar em empresa grande (remotion.dev).
- ffmpeg, para mexer em vídeo, e Whisper, para transcrever a fala no seu próprio computador. Os dois são gratuitos.
## Passo a passo

### 1. Escolha de 3 a 4 vídeos de referência

Procure vídeos que cresceram na última semana e que tenham o estilo que você quer aprender, mesmo que o assunto seja outro. Salve os arquivos numa pasta chamada referencias.

Estudo não é cópia. Aprenda o jeito de contar, nunca copie a história, o personagem nem o texto de outra pessoa.

### 2. Ensine a IA a enxergar

A IA olha poucos quadros por segundo de um vídeo e perde o que importa: câmera, ritmo, movimento. Por isso tire os quadros você mesmo, com a folha de contato do kit (um monte de quadros lado a lado, na ordem), e transcreva a fala com o transcrever.py.

### Pedido: Analisar a referência

```
Na pasta referencias/ estão vídeos de um estilo que eu admiro. Para cada vídeo, use a folha de contato (quadros lado a lado) e a transcrição. Analise cena por cena: como é a câmera, o ritmo das cenas, as cores, o texto na tela, os objetos e o personagem. Me diga o que o vídeo faz que eu não estou vendo. Não copie história nem texto: quero entender a técnica.
```

### 3. Monte uma biblioteca de objetos

Em vez de pedir tudo do zero a cada vídeo, peça uma coleção de objetos em código, nas suas cores. O kit traz uma pronta, com guindaste, tijolos, envelopes, pastas, escudo, lupa, calendário e mais, para você usar de ponto de partida.

### Pedido: Montar a biblioteca

```
Com base na análise, crie a pasta biblioteca/ com os objetos e os movimentos que esse estilo usa. Cada objeto deve ser um componente de código, nas minhas cores (veja o CLAUDE.md). Faça uma página que mostre todos os objetos juntos, para eu conferir. Não crie cena nenhuma ainda.
```

### 4. Dê uma memória ao projeto

Copie o modelo CLAUDE.md do kit para a pasta do projeto e preencha as lacunas: formato, cores, fontes, regras. O Claude lê esse arquivo toda vez que abre, e por isso o vigésimo vídeo sai com a cara do primeiro.

### Pedido: Salvar o aprendizado

```
Leia o CLAUDE.md. Salve nele o que aprendemos hoje sobre o estilo: [descreva]. Quero que, em toda conversa nova, você leia este arquivo e a biblioteca antes de criar qualquer cena.
```

### 5. Escreva o roteiro do seu jeito e aprove antes da voz

Frases curtas, tom de conversa, lido em voz alta. Só depois de aprovar o texto gere a voz. Se usar voz clonada, avise na descrição do vídeo que ela é feita com inteligência artificial.

### Pedido: Roteiro

```
Escreva o roteiro de [assunto] em tom de conversa, frases curtas, uns [40] segundos. Divida em cenas, uma por frase. Me mostre só o texto, para eu aprovar antes de gerar a voz.
```

### 6. Marque o tempo de cada palavra

Com a voz pronta, o Whisper marca o tempo de cada palavra. É esse tempo que faz a palavra grande aparecer exatamente quando você fala.

### Pedido: Tempo das palavras

```
A voz já está na pasta. Transcreva com tempo de cada palavra (Whisper local), corrija os termos de marca pelo texto aprovado e guarde o resultado em tempos/.
```

### 7. Prévia, render e publicação

Peça sempre 3 quadros de prévia antes de renderizar. Depois, o volume no padrão das redes e uma música baixa por baixo da voz.

### Pedido: Montar e renderizar

```
Monte as cenas no tempo da fala, com a palavra grande no topo. Mostre 3 quadros de prévia. Depois do meu ok, renderize em MP4, deixe o volume em -14 LUFS e uma música baixa por baixo da voz, que abaixa quando eu falo.
```

### 8. Quando der errado, aponte o quê

Não adianta só reclamar. Diga o que está errado e mande o Claude voltar na biblioteca:

### Pedido: Corrigir uma cena

```
Esta cena ficou [infantil / só com caixas / com o personagem o tempo todo / com movimento duro]. Volte na biblioteca e no CLAUDE.md e refaça seguindo o estilo. Me mostre 3 quadros antes de renderizar.
```

## Avisos

Marca citada na fala, emblema oficial na tela: use os arquivos oficiais de cada marca e nunca redesenhe um logo.

Música, imagem e voz precisam ter direito de uso. Na dúvida, não use.

Se o assunto envolver saúde, dinheiro ou dados de outras pessoas, confira tudo em fonte oficial antes de publicar.

## Checklist final

- [ ] Salvei de 3 a 4 vídeos de referência
- [ ] Gerei a folha de contato e a transcrição
- [ ] Montei a biblioteca de objetos
- [ ] Preenchi o CLAUDE.md do projeto
- [ ] Aprovei o roteiro antes de gerar a voz
- [ ] Vi a prévia antes de renderizar
## Quem fez

Método e kit da Oficina do BirutIA, a partir do estúdio de vídeo que usamos todos os dias. Remotion (remotion.dev), ffmpeg (ffmpeg.org) e Whisper (OpenAI) são projetos de terceiros, citados com os links oficiais.

Oficina do BirutIA - material gratuito. Conferido em 03/12/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
