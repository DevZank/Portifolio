# 🎮 Portfólio — estilo tela inicial do PS5

Portfólio pessoal inspirado na interface do **PlayStation 5**. Cada projeto é um "jogo" no carrossel: ao selecionar um card, o destaque, os detalhes, o **fundo** e a **música** mudam junto. Dá para navegar pelo **mouse, toque, teclado (setas/WASD) e controle de videogame** (Xbox, PlayStation ou genérico), com som a cada movimento.

<img width="1920" height="1080" alt="Primeiro protótipo" src="https://github.com/user-attachments/assets/1d05d2ab-10f0-4215-a0db-355918fb1f78" />

> Este repositório é só o **frontend** (o site). Os dados vêm de uma API própria, que fica em um repositório separado (**backend**). Sem a API, o site funciona com dados de exemplo.

---

## 📑 Sumário

- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Como rodar](#-como-rodar)
- [Variáveis de ambiente](#-variáveis-de-ambiente)
- [De onde vêm os dados](#-de-onde-vêm-os-dados)
- [Estrutura de pastas](#-estrutura-de-pastas)
- [Como funciona por dentro](#-como-funciona-por-dentro)
  - [Navegação estilo console](#1-navegação-estilo-console-setas-wasd-mouse-e-toque)
  - [Controle de videogame (Gamepad API)](#2-controle-de-videogame-gamepad-api)
  - [Fundo e música de cada projeto](#3-fundo-e-música-de-cada-projeto)
  - [Biblioteca](#4-biblioteca)
  - [Currículo](#5-currículo)
  - [Responsividade](#6-responsividade)
- [Colocar no ar (Docker + Nginx)](#-colocar-no-ar-docker--nginx)
- [Dicas para editar](#-dicas-para-editar)

---

## ✨ Funcionalidades

| | |
|---|---|
| 🎠 **Carrossel de projetos** | Cards que deslizam; o selecionado cresce e mostra o nome |
| 🖼️ **Destaque (Hero)** | Título, etapa atual, horas investidas e botão **Iniciar** (abre o projeto no ar) |
| 📋 **Detalhes** | Sobre o projeto, tecnologias com ícones, linha do tempo das etapas e link do GitHub |
| 📚 **Biblioteca** | Último card do carrossel: mostra uma grade de projetos menores (imagem + link) |
| 📱 **Aba Mídia** | Redes sociais, currículo em PDF e e-mail |
| 👤 **Currículo** | Ao clicar na foto do topo: experiência, formação, cursos, tecnologias e idiomas |
| 🌄 **Fundo por projeto** | Cada projeto pode ter a sua imagem de fundo, com transição suave |
| 🎵 **Música por projeto** | Cada projeto pode ter a sua música, com troca gradual de volume |
| ⌨️ **Navegação por teclado** | Setas ou WASD, Enter para confirmar |
| 🎮 **Controle de videogame** | Direcional/analógico, A, B (voltar), X (detalhes), Y (perfil), LB/RB — via Gamepad API do navegador |
| 🔊 **Som de navegação** | Um "clique" a cada movimento, como no console |
| 📐 **Responsivo** | Funciona em tela grande, notebook, tablet e celular |

---

## 🛠️ Tecnologias

| Tecnologia | Para quê |
|---|---|
| [React 19](https://react.dev) | Interface |
| [TypeScript](https://www.typescriptlang.org) | JavaScript com tipos (pega erros antes de rodar) |
| [Vite](https://vite.dev) | Servidor de desenvolvimento e build |
| CSS puro | Estilos (com CSS aninhado e `@media` para responsividade) |
| Gamepad API | Controle de videogame (já vem nos navegadores) |
| [Devicon](https://devicon.dev) e [Simple Icons](https://simpleicons.org) | Ícones das tecnologias |
| [flagcdn](https://flagcdn.com) | Bandeiras dos idiomas |
| Docker + Nginx | Publicação |

Nenhuma biblioteca extra de interface: tudo foi feito com React e CSS.

---

## 🚀 Como rodar

**Pré-requisito:** [Node.js 22](https://nodejs.org) ou mais novo.

```bash
# 1. instalar as dependências
npm install

# 2. (opcional) apontar para a API — veja "Variáveis de ambiente"
cp .env.example .env

# 3. rodar em modo de desenvolvimento
npm run dev
```

Abra **http://localhost:5173**.

| Comando | O que faz |
|---|---|
| `npm run dev` | Liga o site em modo de desenvolvimento (atualiza sozinho ao salvar) |
| `npm run build` | Confere os tipos e gera a versão final na pasta `dist/` |
| `npm run preview` | Mostra a versão final (`dist/`) no navegador |
| `npm run lint` | Procura problemas no código |

---

## 🔧 Variáveis de ambiente

Ficam no arquivo `.env` (copie de `.env.example`). O Vite só lê variáveis que começam com `VITE_`, e só quando o `npm run dev` liga — **reinicie depois de mudar**.

| Variável | Obrigatória? | Exemplo | O que faz |
|---|---|---|---|
| `VITE_API_URL` | Não | `http://localhost:8000` | Endereço da API (backend). **Vazio = usa os dados de exemplo** de `src/dados/exemplo.ts` |

| Situação | Valor |
|---|---|
| Sem backend (só testar o visual) | deixe vazio |
| Backend rodando no seu computador | `http://localhost:8000` |
| Docker (site + backend juntos) | `/api` — o `docker-compose` já passa isso sozinho |

> ⚠️ Tudo que começa com `VITE_` vai parar dentro do site e **qualquer pessoa pode ver**. Nunca coloque senhas ou chaves aqui.

---

## 🗂️ De onde vêm os dados

Os componentes **não sabem** de onde os dados vêm: eles pedem para `src/servicos/api.ts`, que decide.

```
                 ┌─ VITE_API_URL vazio ──▶ src/dados/exemplo.ts (dados de exemplo)
componente ──▶ api.ts
                 └─ VITE_API_URL definido ─▶ API (backend) ──▶ banco de dados
```

| Função | Rota da API | O que traz |
|---|---|---|
| `buscarProjetos()` | `GET /projetos` | Cards do carrossel (com fundo e música) |
| `buscarRedes()` | `GET /redes` | Itens da aba Mídia |
| `buscarBiblioteca()` | `GET /biblioteca` | Projetos pequenos da Biblioteca |
| `buscarPerfil()` | `GET /perfil` | O currículo |

- O **formato** de cada dado está em [`src/tipos.ts`](src/tipos.ts), com cada campo comentado.
- Cada busca é feita **uma vez só** e guardada (trocar de aba não chama a API de novo).
- O hook [`useDados`](src/hooks/useDados.ts) controla os estados **carregando → pronto / erro**. Se a API falhar, aparece a tela "Não foi possível carregar" com o botão **Tentar de novo** (que também funciona pelas setas e pelo controle).

---

## 📁 Estrutura de pastas

```
src/
├── App.tsx                 abas (Projetos / Mídia / Currículo), fundo e música
├── tipos.ts                formato de todos os dados
├── som.ts                  o "clique" da navegação
├── dados/exemplo.ts        dados usados quando não há API
├── servicos/api.ts         todas as buscas de dados
├── ambiente/
│   ├── ambiente.ts         "contexto" do fundo e da música atuais
│   ├── Fundo.tsx           fundo com transição suave entre imagens
│   └── useMusica.ts        música de fundo com troca gradual de volume
├── hooks/
│   ├── useNavegacao.ts     navegação por setas/WASD/mouse/toque
│   ├── useControle.ts      controle de videogame (Gamepad API)
│   └── useDados.ts         carregando / erro / dados
└── components/
    ├── Header/             abas, botão do currículo, relógio
    ├── Projetos/           junta carrossel + destaque + detalhes
    ├── Carrossel/  Card/   o carrossel e cada card
    ├── Hero/               destaque do projeto selecionado
    ├── Explorar/           os 3 blocos de Detalhes
    ├── Biblioteca/         grade de projetos pequenos
    ├── Midia/              aba Mídia
    ├── Curriculo/          página do currículo
    ├── DicasControle/      barrinha com os botões do controle
    └── Estado/             telas de carregando / erro / vazio
public/
├── fundos/                 imagens de fundo (otimizadas, até 1920px)
├── musicas/                músicas de fundo (.mp3)
└── sound1.mp3              som da navegação
```

---

## 🧠 Como funciona por dentro

### 1. Navegação estilo console (setas, WASD, mouse e toque)

📄 [`src/hooks/useNavegacao.ts`](src/hooks/useNavegacao.ts)

A ideia: a página é tratada como uma **grade de linhas**. Todo elemento que pode ser selecionado ganha o atributo `data-linha` com o número da linha:

```
linha 0 → botões do topo (abas, currículo, foto)
linha 1 → cards do carrossel
linha 2 → "Exibir detalhes da etapa"   (na Biblioteca: a grade de projetos)
linha 3 → botões "Iniciar" e "..."
linha 4 → blocos de Detalhes
linha 5 → link do GitHub
```

```tsx
<button data-linha={3}>Iniciar</button>
```

A cada tecla, o hook:

1. Junta todos os `[data-linha]` da página e agrupa por linha;
2. Descobre onde está a seleção atual (`document.activeElement`);
3. **← →** andam dentro da linha; **↑ ↓** mudam de linha;
4. Ao mudar de linha, escolhe o item **mais próximo na horizontal** — ou, se a linha tiver um item marcado como `selected` (o card do carrossel), volta nele, como o PS5 faz;
5. Se uma linha "quebra" em várias fileiras na tela (a grade da Biblioteca, os blocos no celular), **↑ ↓ andam entre as fileiras** antes de mudar de linha;
6. Seleciona com `element.focus()`, rola a página até o item e toca o som.

A seleção usa o **foco nativo do navegador**, então ela funciona junto com o mouse (clicar seleciona), o toque e a tecla Tab. O contorno branco vem do CSS `:focus`.

O carrossel não tem lógica de teclado própria: quando um card recebe foco, ele avisa (`onFocus`) e o carrossel desliza até ele com `transform: translateX(...)`.

### 2. Controle de videogame (Gamepad API)

📄 [`src/hooks/useControle.ts`](src/hooks/useControle.ts) · [`src/components/DicasControle/`](src/components/DicasControle/)

Usa a **[Gamepad API](https://developer.mozilla.org/pt-BR/docs/Web/API/Gamepad_API)**, que **já vem nos navegadores** (Chrome, Edge, Firefox, Safari) — não precisa instalar nada. Funciona com controle de Xbox, PlayStation e a maioria dos genéricos, por cabo ou Bluetooth.

#### Mapeamento

| Controle | Xbox | PlayStation | Ação no site |
|---|---|---|---|
| Direcional / analógico esquerdo | ✚ / L | ✚ / L | Mover a seleção (igual às setas) |
| Botão 0 | **A** | **✕** | Confirmar (igual Enter / clique) |
| Botão 1 | **B** | **◯** | Voltar uma etapa (fecha o que está aberto → sobe ao topo → aba anterior) |
| Botão 2 | **X** | **□** | Descer para Detalhes (de novo: Capturas de tela) |
| Botão 3 | **Y** | **△** | Abrir o perfil (currículo dentro do site) |
| Botão 4 | **LB** | **L1** | Aba anterior |
| Botão 5 | **RB** | **R1** | Próxima aba |

Os números são do **"layout padrão"** (`mapping: "standard"`) da especificação: todo controle reconhecido pelo navegador usa a mesma numeração — por isso o mesmo código serve para Xbox e PlayStation. Direcional: botões 12 (↑), 13 (↓), 14 (←), 15 (→). Analógico esquerdo: `axes[0]` (horizontal) e `axes[1]` (vertical), de -1 a 1.

#### Como foi feito

**1. Ler o controle várias vezes por segundo (polling).** A Gamepad API não avisa quando um botão é apertado: é preciso perguntar. O hook usa `requestAnimationFrame` (≈ 60 vezes por segundo, sincronizado com a tela) e chama `navigator.getGamepads()`:

```ts
function lerControle() {
  const controle = Array.from(navigator.getGamepads()).find((c) => c !== null);
  if (controle) { /* lê botões e analógico */ }
  quadro = requestAnimationFrame(lerControle); // agenda a próxima leitura
}
```

**2. Detectar o "momento do aperto".** Como a leitura é contínua, um botão segurado apareceria como apertado em vários quadros seguidos. O hook guarda como cada botão estava na leitura anterior e só age quando ele **acabou** de ser apertado:

```ts
const acabouDeApertar = (n) => controle.buttons[n].pressed && !antes[n];
```

**3. Analógico com "zona morta".** O analógico nunca fica exatamente em 0 (sempre tem um tremidinho). Só conta como movimento acima de **0,5** (metade do curso). Se ele estiver na diagonal, vale o eixo mais forte.

**4. Segurar para repetir.** Segurando uma direção, o primeiro movimento é imediato, espera **0,4 s** e depois repete a cada **0,15 s** — igual a segurar uma tecla.

**5. Reaproveitar toda a navegação do teclado.** Em vez de duplicar a lógica, o controle **finge que uma seta foi apertada**: dispara um `KeyboardEvent` sintético, e o `useNavegacao` cuida do resto (som, rolagem, carrossel...).

```ts
alvo.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
```

- **A** chama `.click()` no item selecionado;
- **B**, **X** e **Y** chamam ações do site (veja o item 7);
- **LB/RB** clicam na aba anterior/seguinte do topo.

**6. Dicas na tela.** Os eventos `gamepadconnected` e `gamepaddisconnected` ligam/desligam a barrinha com os botões (A Confirmar · B Voltar · X Detalhes · Y Perfil · LB RB Trocar aba), como no PS5. O site descobre a marca pelo nome do controle (`gamepad.id`: o código `054c` é da Sony) e desenha os botões certos, com as cores de cada um: A/B/X/Y no Xbox, ✕/◯/□/△ no PlayStation. Com controle conectado, a foto do perfil ganha a marquinha do **Y** (ou △), mostrando o atalho.

**7. B = "voltar" de verdade.** O `App.tsx` guarda um histórico das abas visitadas (igual ao voltar do navegador). Cada aperto do B volta **uma etapa**, nesta ordem:
1. se tem algo aberto por cima (ex.: captura em tela cheia), fecha. O controle dispara um `Escape`; quem estiver aberto chama `preventDefault()` para avisar que fechou;
2. se a página está rolada para baixo, sobe ao topo;
3. senão, volta para a aba anterior (ex.: Mídia → Perfil → B → Mídia).

As ações de B, X e Y ficam no `App.tsx` (ele sabe qual aba está aberta) e são passadas para o `useControle`. As funções que rolam a página e põem a seleção no lugar certo ficam em `src/hooks/atalhos.ts`.

#### Limitações dos navegadores (e como foram tratadas)

- **O controle só aparece depois de apertar algum botão** com a página aberta — é uma proteção de privacidade dos navegadores.
- **Som e abas novas:** os navegadores só liberam som e abas novas depois que a pessoa "interage" com a página, e alguns não contam o controle como interação. Por isso:
  - o som começa a tocar no primeiro clique/tecla;
  - links que abririam em aba nova, se forem bloqueados, abrem **na mesma aba**.

### 3. Fundo e música de cada projeto

📄 [`src/ambiente/`](src/ambiente/)

Cada projeto pode ter um `fundo` (imagem) e uma `musica` (mp3). A aba Projetos avisa o `App` sempre que o card selecionado muda (através de um **contexto** do React, `AmbienteContexto`).

**Fundo com transição** ([`Fundo.tsx`](src/ambiente/Fundo.tsx)):

1. A imagem nova é **carregada antes** de aparecer (`new Image()`), então a tela nunca pisca;
2. Ela entra como uma **camada nova por cima**, invisível (`opacity: 0`);
3. A camada "acende" em **1,2 s** (`transition: opacity`) com um zoom leve de 106% → 100%;
4. Quando termina (`transitionend`), as camadas de baixo são removidas. Trocas rápidas nunca acumulam mais de 2 camadas.

**Música com troca gradual** ([`useMusica.ts`](src/ambiente/useMusica.ts)):

- A música anterior **abaixa** até 0 e a nova **sobe** até o volume escolhido, em 1,2 s, ao mesmo tempo;
- Toca em loop; a antiga é liberada da memória depois de silenciar;
- **Autoplay:** o site tenta tocar assim que abre. Mas os navegadores proíbem som antes da pessoa interagir com a página (regra de todos eles, não dá para desligar pelo código). Quando isso acontece, a música começa na primeira interação (clique, toque ou tecla);
- **Controle de volume** no canto de baixo: uma barra em pé em cima do alto-falante. Começa em **30%** (`VOLUME_PADRAO` no `App.tsx`), a barra ajusta de 0 a 100% e o alto-falante muta/desmuta. A escolha fica salva no navegador (`localStorage`, chave `portfolio_volume`).

### 4. Biblioteca

📄 [`src/components/Biblioteca/`](src/components/Biblioteca/)

Card fixo no fim do carrossel, com ícone de grade desenhado em SVG no próprio código ([`icone.ts`](src/components/Biblioteca/icone.ts)). Quando selecionado, o destaque e os detalhes dão lugar a uma **grade de imagens quadradas**; cada uma é um link para um projeto menor. A grade usa `grid-template-columns: repeat(auto-fill, minmax(150px, 1fr))`, então o número de colunas se ajusta à tela.

### 5. Currículo

📄 [`src/components/Curriculo/`](src/components/Curriculo/)

Abre ao clicar na foto do topo. Mostra foto, nome, local, sobre mim, experiência (com logo da empresa), tecnologias, formação acadêmica, cursos e idiomas (com bandeira, a partir do código do país: `br`, `us`...). Cada seção pode ser escondida pelo painel do backend, e seções vazias somem sozinhas.

### 6. Responsividade

Cada arquivo CSS tem, no final, um bloco `RESPONSIVO` com `@media` para **1024px**, **768px** e **480px**. O carrossel se ajusta só trocando variáveis CSS (`--card-w`, `--card-w-selected`, `--gap`), e o deslizamento é calculado a partir delas.

---

## 🐳 Colocar no ar (Docker + Nginx)

O [`Dockerfile`](Dockerfile) tem duas fases:

1. **Node** monta o site (`npm run build`), recebendo o endereço da API pelo argumento `VITE_API_URL`;
2. **Nginx** serve os arquivos prontos na porta **8080**.

```bash
# só o site (com dados de exemplo)
docker build -t portfolio-front .
docker run -p 8080:8080 portfolio-front

# com a API em /api
docker build --build-arg VITE_API_URL=/api -t portfolio-front .
```

O [`nginx.conf`](nginx.conf) também repassa tudo que chega em **`/api/...`** para o container `backend` (porta 8000). Assim o site e a API ficam no mesmo endereço e o backend não precisa ficar exposto na internet. Se o backend não existir, o site liga normalmente (o `/api` só responde erro).

Para rodar **site + backend juntos**, use um `docker-compose.yml` na pasta acima dos dois repositórios:

```yaml
services:
  backend:
    build: ./backend
    env_file: ./backend/.env
    volumes:
      - dados_portfolio:/dados
    restart: unless-stopped

  frontend:
    build:
      context: ./frontend/portifolio
      args:
        VITE_API_URL: /api
    ports:
      - "8080:8080"
    depends_on:
      - backend
    restart: unless-stopped

volumes:
  dados_portfolio:
```

```bash
docker compose up -d --build
```

---

## ✏️ Dicas para editar

**Adicionar um botão à navegação por setas/controle:** coloque `data-linha={número}`. Se for uma `<div>` (e não `<button>` ou `<a>`), coloque também `tabIndex={0}`:

```tsx
<div className="meu-bloco" tabIndex={0} data-linha={4}>...</div>
```

**Trocar o som da navegação:** substitua `public/sound1.mp3`.

**Trocar o link do currículo do topo:** constante `LINK_CURRICULO` no começo de [`Header.tsx`](src/components/Header/Header.tsx).

**Imagens de fundo:** use imagens de até **1920px de largura** (de preferência na horizontal) e comprimidas (ex.: [squoosh.app](https://squoosh.app)). Imagens grandes demais deixam o site lento, principalmente no celular.

**Músicas:** prefira faixas sem voz e com licença livre (ex.: Biblioteca de Áudio do YouTube, Pixabay Music). Arquivos `.mp3` de poucos MB.
