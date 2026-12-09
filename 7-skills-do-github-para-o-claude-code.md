# 7 skills do GitHub para o Claude Code

Matt Pocock, ECC, Ponytail, Impeccable, Security Audit, Hallmark e Anatomy: o que cada skill faz, quem criou, as estrelas no GitHub e o comando para instalar.

Uma skill é um pacote de instruções que você instala uma vez e o Claude Code passa a usar sempre. Todas as sete abaixo são gratuitas e estão no GitHub. As estrelas são as do GitHub em 09/12/2026.

Antes de começar. Os comandos foram conferidos no README de cada repositório em 09/12/2026 e podem mudar em versões novas. A maioria precisa do Node.js instalado. Instale só o que você for usar e leia o que cada skill faz no próprio repositório.

## Passo a passo

### 1. Matt Pocock: skills pequenas para engenharia de verdade (★ 343 mil)

Skills pequenas, fáceis de adaptar, feitas por Matt Pocock (mattpocock/skills).

### Pedido: Instalar no Claude Code

```
claude plugin install mattpocock-skills@claude-plugins-official
```

Depois, dentro do Claude Code, rode /setup-matt-pocock-skills uma vez, como indica o README.

### 2. ECC: skills, memória e segurança num pacote (★ 320 mil)

Criada por Affaan Mustafa (affaan-m/ECC). Junta skills, memória e segurança, e o agente vai guardando o que deu certo. Precisa de Node.js 18 ou mais novo, Git e Claude Code 2.1 ou mais novo.

### Pedido: Instalar (assistente guiado)

```
npx ecc-universal@2.2.3 setup
```

Depois abra uma sessão nova do Claude Code e rode /plugin list para confirmar que o ecc@ecc está ativo. Escolha só este caminho; não instale por cima de outra instalação completa.

### 3. Ponytail: só o código que a tarefa precisa (★ 208 mil)

De Dietrich Gebert (DietrichGebert/ponytail). Faz o Claude escrever só o necessário. O autor diz, nos testes dele, 53% menos código (resultado do README do autor, não nosso). No Claude Code são dois comandos, um de cada vez:

### Pedido: Instalar, passo 1

```
/plugin marketplace add DietrichGebert/ponytail
```

### Pedido: Instalar, passo 2

```
/plugin install ponytail@ponytail
```

### 4. Impeccable: tira a cara de página feita por IA (★ 124 mil)

De Paul Bakaus (pbakaus/impeccable). Remove o que denuncia uma página feita por IA e revisa o resultado. No README há uma comparação "sem e com" o Impeccable. Rode na pasta do seu projeto:

### Pedido: Instalar

```
npx impeccable install
```

O instalador pergunta se é para o projeto ou global e oferece uma verificação automática de design. O README recomenda aceitar. Reinicie a ferramenta depois.

### 5. Security Audit, da Cloudflare: caça falhas e tenta derrubá-las (★ 83 mil)

Repositório oficial da Cloudflare (cloudflare/security-audit-skill). A auditoria tem seis fases: reconhecimento, caça às falhas, validação, saída estruturada, verificação independente e relatório. Um agente tenta provar que cada falha não existe, e só fica o que resiste.

### Pedido: Instalar

```
npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit
```

Para instalar para o seu usuário em todos os projetos, acrescente --global no final.

### 6. Hallmark: 50 temas de design (★ 69 mil)

De Nutlope (nutlope/hallmark, site usehallmark.com). São cinquenta temas e ela confere a página num navegador de verdade antes de entregar. Precisa de Node.js 18 ou mais novo.

### Pedido: Instalar

```
npx skills add nutlope/hallmark -g
```

A conferência no navegador também pede npm i -g puppeteer-core e o Chrome; sem eles, só as checagens estáticas rodam. Como plugin do Claude Code, o README indica /plugin marketplace add nutlope/hallmark e depois /plugin install hallmark@hallmark.

### 7. Anatomy: explica uma ideia com um objeto interativo (★ 31 mil)

Do perfil wheresryan22 (wheresryan22/anatomy). Você pede para explicar uma ideia e ela constrói um objeto interativo. Não pede chave de API.

### Pedido: Instalar

```
npx skills add wheresryan22/anatomy -g
```

Para instalar só para o Claude Code, acrescente -a claude-code no final.

## Cuidados

- Skill roda instruções no seu computador: leia o README e instale só de fontes oficiais.
- Se um comando falhar, confira o README do repositório; ele é a fonte e pode ter mudado.
- Todas as skills deste guia são gratuitas.
Oficina do BirutIA - material gratuito. Conferido em 09/12/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
