# Sala de aula com agentes de IA (OpenMAIC)

O OpenMAIC transforma um assunto ou um documento em uma aula interativa, com professor de IA, colegas virtuais, quadro branco e quiz. Veja como rodar no seu computador e quanto realmente custa.

O OpenMAIC (Open Multi-Agent Interactive Classroom, repositório THU-MAIC/OpenMAIC, licença MIT) é uma plataforma de código aberto que transforma qualquer assunto ou documento em uma aula interativa. Agentes de IA fazem o papel de professor e de colegas, explicam no quadro branco, falam em voz alta e aplicam quizzes e simulações.

As aulas podem ser exportadas como apresentação .pptx, como um arquivo .html que roda offline ou como pacote ZIP para levar a outro computador.

Sobre o custo: o programa é gratuito, mas ele precisa de um modelo de IA para funcionar. Se você ligar um serviço pago, o consumo é cobrado por esse serviço. O projeto também aceita o Lemonade, um provedor local que não exige chave, o que permite testar sem gastar.

## Passo a passo

### 1. Confira os requisitos

- Node.js 22.19 ou mais novo
- pnpm 10 ou mais novo
- Docker (o banco de dados PostgreSQL sobe nele com um comando)
### 2. Baixe e instale

### Pedido: Clonar e instalar

### Pedido: Clonar e instalar

```
git clone https://github.com/THU-MAIC/OpenMAIC.git
cd OpenMAIC
pnpm install
```

### 3. Configure o modelo de IA

Copie o arquivo de exemplo e abra o novo arquivo para escolher o provedor do modelo. O exemplo pede só a chave de um provedor; o resto fica comentado até você precisar.

### Pedido: Criar o arquivo de configuração

### Pedido: Criar o arquivo de configuração

```
cp .env.example .env.local
```

### 4. Suba o banco de dados e inicie

O servidor se recusa a iniciar sem o banco, e avisa como resolver. O comando abaixo sobe o banco em Docker.

### Pedido: Banco e aplicação

### Pedido: Banco e aplicação

```
pnpm db:up
pnpm dev
```

Depois descomente, no arquivo de configuração, a linha do endereço do banco local, e abra http://localhost:3000.

### 5. Peça a primeira aula

Descreva o tema ou anexe o material (um capítulo, um PDF). Comece por um assunto pequeno.

### Pedido: Primeira aula

### Pedido: Primeira aula

```
Crie uma aula de 10 minutos sobre frações para um aluno do 6º ano, com exemplos do dia a dia, um quiz de 5 perguntas e correção ao final.
```

## Cuidados importantes

Se você publicar o programa em um servidor, defina um código de acesso longo e aleatório. O README avisa que, sem ele, qualquer pessoa que alcance a porta pode editar e apagar toda a biblioteca.

Não envie ao modelo materiais de alunos ou de clientes sem permissão.

Confira o conteúdo das aulas geradas: a IA pode errar, principalmente em dados e datas.

## Checklist final

- [ ] Defini qual modelo de IA vou usar e sei se ele cobra
- [ ] Testei com um assunto pequeno
- [ ] Revisei a aula antes de mostrar a alguém
- [ ] Não publiquei o servidor sem código de acesso
## Quem fez

OpenMAIC (github.com/THU-MAIC/OpenMAIC). Guia escrito pela Oficina do BirutIA.

Oficina do BirutIA - material gratuito. Conferido em 06/12/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
