# Faça o Claude escrever só o necessário

O Ponytail faz o Claude Code parar e perguntar "isso precisa existir?" antes de criar código novo. Menos peças a mais, menos confusão para você revisar.

Quem cria com o Claude Code já viu: você pede uma coisa simples e ele entrega uma montanha de código, com opções que ninguém pediu. Mais código é mais coisa para dar errado e mais limite de uso gasto. O Ponytail é um plugin que muda esse comportamento: ele faz o Claude agir como um programador experiente que prefere a solução mais curta que resolve tudo. Está no GitHub em DietrichGebert/ponytail, com licença MIT. Usamos aqui na Oficina.

## O que ele faz

- Antes de escrever, o Claude procura se já existe algo pronto no projeto ou na própria linguagem.
- Corta o que ninguém pediu: opções extras, camadas a mais, código "para o futuro".
- Mantém o que não pode faltar: validação, tratamento de erro, segurança e acessibilidade.
- Pede um teste pequeno quando a lógica é delicada.
- No fim da resposta, diz o que deixou de fazer e qual é o risco.
Segundo o próprio autor, em testes com o Claude Code o plugin reduziu o código e o uso de tokens. São números do autor: o resultado no seu projeto pode ser diferente.

## Passo a passo

### 1. Confira se o Node.js está instalado

O plugin usa dois pequenos scripts em Node.js. Sem ele, funciona, mas aparece um aviso de erro.

### 2. Instale pelo Claude Code

Envie os dois comandos abaixo, um de cada vez, na caixa de mensagem do Claude Code:

`

/plugin marketplace add DietrichGebert/ponytail

`

`

/plugin install ponytail@ponytail

`

No aplicativo do Claude (aba Code), também dá para instalar pelo botão + ao lado da caixa de mensagem, em Plugins.

### 3. Escolha o nível

- /ponytail lite: só corta exageros.
- /ponytail full: o padrão, equilibrado.
- /ponytail ultra: o mais enxuto.
Para desligar, escreva "stop ponytail" ou "normal mode".

## Pedido para testar

### Pedido: Comparar antes e depois

```
Preciso de [o que você quer: um script que renomeia fotos pela data, um formulário de contato]. Resolva com o mínimo de código que funcione por completo. No fim, liste o que você deixou de fora e se há algum risco.
```

## Avisos

Leia o código de qualquer plugin antes de instalar: ele roda no seu computador.

"Menos código" não substitui revisão: teste o resultado antes de usar em algo importante.

## Checklist final

- [ ] Node.js instalado
- [ ] Dois comandos enviados separados
- [ ] Nível escolhido
- [ ] Resultado testado
## Quem fez

Plugin de Dietrich Gebert (github.com/DietrichGebert/ponytail, licença MIT). Guia escrito pela Oficina do BirutIA.

Oficina do BirutIA - material gratuito. Conferido em 28/11/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
