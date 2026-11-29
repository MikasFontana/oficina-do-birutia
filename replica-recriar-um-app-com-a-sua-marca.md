# Replica: estudar um app e lançar o seu, com marca própria

Um pacote aberto de 11 skills que mapeia um app, reconstrói as funções, testa, lê as reclamações dos usuários e ajuda a lançar com nome e marca seus. A ordem de uso e os cuidados com marca e direito autoral.

O Replica (GitHub Jakeschincariol/replica-skill, licença MIT) é um pacote de 11 skills para o Claude Code que segue o caminho completo: estuda um app, reconstrói o que ele faz, testa, descobre do que os usuários reclamam e ajuda a lançar uma versão sua, com nome e visual próprios. Nós usamos aqui na Oficina.

A regra do próprio projeto: recriar o que o app faz, deixando de fora o que pertence ao dono. Código, logo, textos e imagens do original ficam fora.

## As 11 skills, na ordem

1. recon: mapeia telas, fluxos e dados a partir do que é público.

2. architect: planeja tecnologia, banco de dados e servidor.

3. design: cria um visual próprio.

4. build: constrói o app tela por tela.

5. backend: login, banco, pagamento e integrações.

6. test: percorre os fluxos procurando erros.

7. diff: compara com o original e lista o que falta.

8. entrepreneur: lê avaliações reais e transforma reclamações em melhorias.

9. brand: cria nome e marca e procura restos do original no código.

10. launch: página de venda, preço e texto de loja.

11. deploy: coloca no ar no seu domínio, só quando você mandar.

## Passo a passo

### 1. Instale como plugin no Claude Code

Envie um comando por vez:

`

/plugin marketplace add Jakeschincariol/replica-skill

`

`

/plugin install replica-skill@replica-skill

`

As ferramentas pedem Python 3.8 ou mais novo.

### 2. Comece validando a ideia

Antes de construir qualquer coisa, descubra se vale a pena:

### Pedido: Vale a pena?

```
/replica-skill:replica-entrepreneur Quero avaliar um app de [categoria], como [nome do app]. Leia avaliações públicas, mostre as principais reclamações com o link da fonte e o tamanho da amostra, e diga se vale construir uma versão melhor para [público].
```

### 3. Siga a ordem, uma skill por vez

Cada skill salva o resultado na pasta replica do projeto, e a próxima lê de lá. Revise cada entrega antes de seguir.

### 4. Faça virar seu antes de lançar

Rode a skill brand e a varredura que procura o nome, o domínio e as cores do original no seu código.

## Avisos

A varredura procura o que você mandar procurar, mas não avalia risco jurídico. Antes de vender, pesquise o nome novo no INPI e nas lojas de apps.

Não use nome, logo ou visual que confunda o cliente, nem o nome do original em anúncios. Marca e concorrência desleal estão na Lei 9.279/1996.

Use contas suas para estudar o app original e respeite os termos de uso dele.

## Checklist final

- [ ] Validei a ideia antes de construir
- [ ] Revisei cada etapa
- [ ] Nome e visual são meus
- [ ] Pesquisei a marca no INPI
## Quem fez

Replica de Jake Schincariol (github.com/Jakeschincariol/replica-skill, licença MIT), conferido no GitHub em 28/11/2026. Guia escrito pela Oficina do BirutIA. Este guia não substitui orientação jurídica.

Oficina do BirutIA - material gratuito. Conferido em 28/11/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
