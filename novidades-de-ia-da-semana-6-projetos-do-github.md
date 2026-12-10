# Novidades de IA da semana: 6 projetos do GitHub (1 a 7 de dezembro)

Sculta, vibeOS, Lyra, pixelcore, Keystone e zword: o que cada projeto faz, quem criou, as estrelas no GitHub e como começar a usar.

Seis projetos de IA que apareceram no GitHub entre 1 e 7 de dezembro de 2026. Todos são gratuitos e abertos. As estrelas são as do GitHub em 09/12/2026; os números de desempenho são os que o próprio projeto divulga no README, não testes nossos.

Antes de começar. Os comandos foram conferidos no README de cada repositório em 09/12/2026 e podem mudar. São projetos novos, alguns feitos por uma pessoa só. Leia o README antes de instalar e use por sua conta e risco.

## Os 6 projetos

### 1. Sculta: um "mini Blender" para a IA (★ 15,9 mil)

Motor de modelagem 3D em Rust, feito para agentes de IA (wrong-nebula/sculta). Segundo o README, o programa tem cerca de 1,7 MB, contra 953 MB do Blender sem interface, e gasta cerca de 3,5 vezes menos tokens nos testes do autor (média de 12 modelos). Licença GPL-3.0.

### Pedido: Testar com um modelo (precisa de Node.js)

```
npx -y sculta-3d eval --strict --out peca.glb script.sculta
```

Para ligar ao seu agente como servidor MCP:

### Pedido: Servidor MCP

```
npx -y -p sculta-3d sculta-mcp
```

### 2. vibeOS: um sistema operacional escrito só por IA (★ 970)

Sistema operacional para arm64, em Rust, com área de trabalho (DimitriFourny/vibeOS). Segundo o README, foi escrito só por modelos de linguagem em quatro dias (30/11 a 03/12/2026), sem nenhuma linha escrita à mão. É um experimento: roda numa máquina virtual (QEMU) e não serve para trocar o seu computador. Para ver funcionando, precisa de Rust e qemu-system-aarch64:

### Pedido: Abrir no QEMU

```
cargo xtask run
```

No Windows ou em computador sem chip Apple, o README manda acrescentar --tcg (emulação por software).

### 3. Lyra: um modelo de linguagem feito por um garoto de 14 anos (★ 1,9 mil)

Modelo de 326 milhões de parâmetros, treinado do zero com 6,4 bilhões de tokens numa única placa RTX 3060 Ti, por um jovem de 14 anos da Sérvia (luka0x12/Lyra). Você não precisa treinar: baixa os pesos já prontos e conversa.

### Pedido: Baixar e conversar (precisa de Git e Python)

```
git clone https://huggingface.co/luka0x12/Lyra-326M-Instruct
cd Lyra-326M-Instruct
pip install torch sentencepiece safetensors numpy
python chat.py
```

É um modelo pequeno: bom para estudar e aprender, não para substituir um assistente grande.

### 4. pixelcore: arte em pixel com luz e animação (★ 2,3 mil)

Skill de agente (xikhar/pixelcore) que cria arte em pixel iluminada e animada a partir de texto, foto, pintura ou rascunho. Licença MIT.

### Pedido: Instalar na pasta do projeto

```
npx skills add xikhar/pixelcore
```

Para instalar no seu usuário, valendo para todos os projetos, acrescente -g.

### 5. Keystone: o "AI Key" da UniFi, grátis (★ 1,4 mil)

Software livre de Colin Armstrong (seeARMS/keystone) que faz o papel do AI Key (US$ 799) e do AI Port (US$ 199) da UniFi Protect: busca em linguagem natural nas câmeras, descrição dos eventos e detecções em câmeras de outras marcas, tudo com modelos abertos rodando no seu computador. Há guias para Home Assistant, Docker, Proxmox, Debian/Ubuntu, Unraid, macOS e Python. Exemplo com Docker Compose (Linux):

### Pedido: Docker Compose

```
mkdir keystone && cd keystone
curl -fsSLO https://raw.githubusercontent.com/seeARMS/keystone/main/docker-compose.yml
curl -fsSLO https://raw.githubusercontent.com/seeARMS/keystone/main/scripts/setup-compose.py
python3 setup-compose.py
docker compose up -d
```

Guia de cada plataforma: https://keystone.armstr.ng/docs/install/. Precisa de uma UniFi Protect já funcionando.

### 6. zword: engenharia reversa para agentes (★ 1,8 mil)

Motor que lê executáveis, bibliotecas e firmware, e responde ao seu agente o que o programa faz, com a função, quem a chama e o pseudocódigo (sai2fast/zword). Segundo o README, decompila um binário de 12 mil funções em menos de 7 segundos. Baixe o pacote do seu sistema na página do projeto, coloque na PATH e rode:

### Pedido: Ligar ao seu agente

```
zword-mcp setup
```

Depois pergunte ao agente, por exemplo: "o que faz a função que chama CreateFileW no app.exe?". Use só em programas que você tem direito de analisar.

## Resumo

| Projeto | Para que serve | Estrelas (09/12) | Licença |

|---|---|---|---|

| Sculta | modelagem 3D para agentes | ~15,9 mil | GPL-3.0 |

| vibeOS | experimento: SO feito por IA | ~970 | MIT |

| Lyra | modelo de linguagem pequeno | ~1,9 mil | Apache-2.0 |

| pixelcore | arte em pixel animada | ~2,3 mil | MIT |

| Keystone | câmeras com IA local | ~1,4 mil | Apache-2.0 |

| zword | engenharia reversa por agente | ~1,8 mil | Apache-2.0 |

Oficina do BirutIA - material gratuito. Conferido em 09/12/2026. As ferramentas de IA mudam com frequência.

Quer automações para a sua empresa? O BirutIA e a MLM Produções podem ajudar. www.mlmproducoes.com.br
