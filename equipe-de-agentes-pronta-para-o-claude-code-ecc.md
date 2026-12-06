# Equipe de agentes pronta para o Claude Code (ECC)

O ECC instala de uma vez dezenas de agentes, centenas de skills e regras que fazem o Claude Code planejar, testar, revisar e lembrar do que importa. Veja a instalação oficial, o que mudou na sua máquina e como desfazer.

O ECC (antes chamado Everything Claude Code; repositório affaan-m/ECC, licença MIT) é um conjunto de agentes, skills, regras e memória para o Claude Code. A ideia do projeto é dar ao agente um processo de engenharia em vez de depender de um pedido perfeito a cada vez: planejar, testar, implementar, revisar, verificar, lembrar e melhorar.

Segundo o README, o pacote traz 72 agentes, 328 skills e 99 comandos de atalho, além de ganchos (hooks), memória e uma verificação de segurança chamada AgentShield. Os números mudam a cada versão. Ele funciona melhor com o Claude Code e também tem caminhos para o Codex e outros agentes.

Instale o ECC somente pelos canais oficiais indicados no README: o repositório no GitHub e os pacotes publicados pelo projeto. Cópias com nomes parecidos existem, e este tipo de pacote executa comandos no seu computador.

## Passo a passo

### 1. Confira os requisitos

- Node.js 18 ou mais novo
- Git instalado
- Claude Code na versão 2.1 ou mais nova
- Uma pasta de testes, para a primeira experiência
### 2. Escolha UM jeito de instalar

O README insiste em não empilhar métodos de instalação. Instalar duas vezes no mesmo agente duplica skills, comandos e ganchos.

Caminho recomendado: instalador guiado. Ele mostra o que já existe, pergunta o escopo e só então grava. A versão indicada no README muda, então confirme o número atual na página do projeto.

### Pedido: Instalador guiado

### Pedido: Instalador guiado

```
npx ecc-universal@2.2.3 setup
```

Caminho alternativo: comandos do próprio Claude Code. Digite dentro do Claude Code:

### Pedido: Plugin nativo

### Pedido: Plugin nativo

```
/plugin marketplace add https://github.com/affaan-m/ECC
/plugin install ecc@ecc
```

Se usar este caminho, pare aqui e não faça instalação manual por cima.

### 3. Abra uma sessão nova e confira

Feche e abra o Claude Code, e digite o comando abaixo. O ecc@ecc deve aparecer como ativo.

### Pedido: Conferir

### Pedido: Conferir

```
/plugin list
```

### 4. Use em uma tarefa pequena

Peça algo que tenha começo, meio e fim, e acompanhe se o agente planeja e testa antes de entregar.

### Pedido: Primeira tarefa

### Pedido: Primeira tarefa

```
Crie uma função que valida CPF, com testes. Mostre o plano antes de escrever o código e rode os testes no final.
```

## Cuidados importantes

O ECC inclui ganchos, que são comandos executados automaticamente em momentos da sessão. Antes de ativar, leia a descrição de cada perfil de ganchos que o instalador mostrar.

Comece pelo perfil mínimo. Ativar centenas de skills de uma vez deixa o Claude Code mais lento e consome mais limite.

Se algo aparecer duplicado, não instale de novo: use a seção de reinício e desinstalação do README.

Teste primeiro numa pasta sem projetos importantes.

## Para desfazer

O README tem uma seção de reinício e desinstalação, e o instalador possui o modo de simulação (--dry-run), que mostra o que faria sem gravar nada. Use o modo de simulação antes de instalar.

## Checklist final

- [ ] Instalei só pelos canais oficiais
- [ ] Escolhi um único método de instalação
- [ ] Conferi com /plugin list
- [ ] Li o que os ganchos fazem antes de ativá-los
- [ ] Testei numa pasta sem arquivos importantes
## Quem fez

ECC (github.com/affaan-m/ECC). Guia escrito pela Oficina do BirutIA.

Oficina do BirutIA - material gratuito. Conferido em 06/12/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
