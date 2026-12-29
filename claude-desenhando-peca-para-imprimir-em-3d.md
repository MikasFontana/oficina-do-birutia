# Claude desenhando peça para imprimir em 3D: da frase ao STL, sem promessa milagrosa

O Claude não desenha sozinho: ele escreve o código da peça no OpenSCAD. Veja o caminho frase → código → STL → fatiador, com pedidos prontos e a pegadinha do encaixe.

Você já viu por aí: "o Claude agora desenha produto para imprimir em 3D". A parte verdadeira é esta: ele não desenha como um projetista, ele escreve o código da peça. Você descreve uma peça simples, com as medidas na mão, ele escreve esse código num programa gratuito chamado OpenSCAD, e desse código sai o arquivo que a impressora 3D entende.

E a pegadinha, dita cedo: peça simples sai bem — suporte, caixinha, gancho. Encaixe e medida precisa não nascem prontos: precisa testar pequeno antes. Isso aqui é tutorial honesto, sem promessa de venda nem de renda.

## Antes de começar

Tudo aqui foi conferido em 29/12/2026 nas páginas oficiais do OpenSCAD (openscad.org) e do PrusaSlicer (prusa3d.com). Você vai precisar de: um computador, o OpenSCAD instalado (grátis), um fatiador como o PrusaSlicer (grátis) ou o Cura, e uma impressora 3D — sua, de um amigo ou de um serviço de impressão. Sem impressora, dá para fazer todo o caminho até o arquivo e só imprimir depois. As medidas neste guia são em milímetros, que é o padrão da impressão 3D.

## O caminho inteiro, em 4 passos

- Peça simples + medida na mão — você decide o que quer e mede.
- O Claude escreve o código — no OpenSCAD, com as medidas separadas no topo.
- Exportar o .STL — o arquivo da peça em 3D.
- Fatiar e imprimir — o fatiador corta a peça em camadas e gera o arquivo da impressora.
## Passo 1 — Escolha uma peça simples e meça

Comece por peça de formato reto: suporte de celular, caixinha, gancho, organizador de cabo, pezinho de móvel. Peça curva, personagem e formato orgânico não são o forte desse caminho — isso é trabalho de modelagem 3D de verdade.

Meça com régua ou paquímetro e anote em milímetros: largura, altura, profundidade e a espessura da parede (4 mm é um bom começo para peça firme). Medida chutada vira peça errada impressa, gastando tempo e filamento.

## Passo 2 — Peça o código ao Claude

O segredo do pedido é dar a medida e pedir as medidas separadas no topo do código, para você ajustar sem caçar número no meio do texto. Pedido pronto para copiar:

### Pedido: Pedido

```
Quero uma peça simples para imprimir em 3D, desenhada em código OpenSCAD.

A peça: um suporte de celular.
Medidas em milímetros: largura 80, profundidade 70, altura do encosto 95, espessura da parede 4. O encosto inclinado uns 15 graus e um lábio na frente para segurar o celular.

Regras do código:
- Todas as medidas como variáveis no topo, com comentário em português.
- Código simples, sem biblioteca externa.
- No fim, me diga em 3 linhas o que conferir antes de exportar.
```

Cole o código que ele entregar no OpenSCAD (download oficial: https://openscad.org/downloads.html) e aperte F5 para ver a prévia. Gira a peça na tela e confere se o formato faz sentido. Achou estranho? Volta no Claude e descreve o que está errado — ele ajusta o código.

Um código de exemplo, do jeito que ele deve sair:

### Pedido: Código de exemplo

```
// Suporte de celular simples — medidas em mm
largura = 80;
profundidade = 70;
espessura = 4;
altura_encosto = 95;
angulo = 15;

union() {
    // base
    cube([largura, profundidade, espessura]);
    // encosto inclinado atrás
    translate([0, profundidade - espessura, espessura * sin(angulo)])
        rotate([-angulo, 0, 0])
            cube([largura, espessura, altura_encosto]);
    // lábio da frente, segura o celular
    translate([0, 12, espessura])
        cube([largura, espessura, 14]);
}
```

Mudou a largura para 90 no topo, a peça inteira acompanha. É essa a graça de desenhar com código.

Outros pedidos prontos:

Caixinha com tampa (já pedindo a folga do encaixe):

### Pedido: Pedido

```
Escreva em OpenSCAD uma caixinha retangular com tampa de encaixe.
Medidas internas em mm: 60 de largura, 40 de profundidade, 30 de altura. Parede de 2,4 mm.
A tampa encaixa por fora, com folga de 0,3 mm de cada lado para não travar.
Medidas como variáveis no topo, comentários em português, sem biblioteca externa.
```

Quando o OpenSCAD mostrar erro:

### Pedido: Pedido

```
Colei seu código no OpenSCAD e apareceu este erro: [cole o erro aqui].
Corrija o código inteiro e me explique em 2 linhas o que estava errado.
Não mude as medidas da peça.
```

## Passo 3 — Exporte o arquivo .STL

Com a peça certa na tela, aperte F6. O F5 é só prévia rápida; o F6 renderiza a peça de verdade, e é dele que sai o arquivo. Depois: Arquivo → Exportar → Exportar como STL e salve o .stl.

O STL é a peça em 3D — ainda não é a impressão. Ele não sabe qual é a sua impressora, nem o material, nem a velocidade. Quem decide isso é o próximo passo.

## Passo 4 — Fatie e imprima

Abra o .stl no fatiador — PrusaSlicer (download oficial: https://www.prusa3d.com/p/prusaslicer/) ou Cura. O fatiador corta a peça em camadas fininhas (0,2 mm é o padrão de começo) e mostra o tempo de impressão e quanto material vai gastar, antes de você imprimir.

Antes de mandar imprimir, confira três coisas: a peça está na escala certa (80 mm na tela, não 8 nem 800), a posição na mesa faz sentido e o suporte está ligado onde a peça tem parte "no ar". Aí sim, gera o arquivo da impressora e imprime.

## A pegadinha — encaixe não nasce pronto

Impressora 3D tem tolerância: o furo de 10,0 mm pode sair 9,8, e o pino de 10,0 não entra. Por isso, peça que encaixa em outra pede folga de 0,2 a 0,4 mm — e pede teste.

Antes da peça final, imprima só um pedacinho de teste: um anelzinho do furo, um trechinho do encaixe, 20 mm de peça. Gastou 10 minutos e descobriu a medida certa? Economizou a peça inteira. Pedido pronto para isso:

### Pedido: Pedido

```
Minha peça tem um encaixe que precisa funcionar. Antes de eu imprimir a peça inteira, escreva em OpenSCAD uma pecinha de teste de no máximo 25 mm que testa só esse encaixe, com três folgas diferentes lado a lado: 0,2, 0,3 e 0,4 mm. Assim eu imprimo o teste, vejo qual encaixa e te conto para ajustar a peça final.
```

## Avisos

Não é CAD profissional. Peça simples e reta, sim. Peça de engenharia, com tolerância apertada ou que aguenta peso e calor, precisa de projeto de verdade e de teste — não confie a segurança de ninguém numa peça desenhada por inteligência artificial sem conferir.

O Claude pode errar a geometria mesmo com o código "rodando". Olhe a prévia no OpenSCAD e confira as medidas antes de exportar.

Imprimir custa tempo e material. Peça grande de primeira é o caminho mais rápido para desperdiçar filamento. Comece pequeno.

Modelo dos outros tem dono. Se a ideia veio de um arquivo que você baixou, confira a licença antes de imprimir para qualquer fim além do uso pessoal.

Sem impressora, sem impressão. O caminho até o STL é grátis; imprimir depende de ter acesso a uma impressora ou pagar um serviço.

## Checklist final

- [ ] Escolhi uma peça simples, de formato reto
- [ ] Medi tudo em milímetros, com régua ou paquímetro
- [ ] Pedi o código com as medidas no topo
- [ ] Conferi a prévia no OpenSCAD (F5)
- [ ] Renderizei de verdade (F6) e exportei o .STL
- [ ] Fatíei e conferi escala, posição e suporte
- [ ] Se tem encaixe, imprimi o teste pequeno antes
## Quem fez

Guia da Oficina do BirutIA. Fontes oficiais conferidas em 29/12/2026: OpenSCAD, página oficial e downloads (https://openscad.org/ e https://openscad.org/downloads.html); PrusaSlicer, página oficial da Prusa (https://www.prusa3d.com/p/prusaslicer/) e base de conhecimento da Prusa sobre instalação (https://help.prusa3d.com/article/install-prusaslicer_1903).

Oficina do BirutIA - material gratuito. Conferido em 29/12/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
