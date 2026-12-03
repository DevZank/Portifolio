import { useEffect, useRef } from "react";
import { tocarSom } from "../som";

/*
  NAVEGAÇÃO ESTILO PS5
  --------------------
  Todo elemento com data-linha={número} entra na navegação.
  A página vira uma grade de linhas:
    linha 0 → botões do Header
    linha 1 → cards do Carrossel
    linha 2 → link "Exibir detalhes da etapa"
    linha 3 → botões "Iniciar" e "..."
    linha 4 → os 3 blocos de "Detalhes"
    linha 5 → link do GitHub
    linha 6 → capturas de tela (se o projeto tiver)

  Com o card "Biblioteca" selecionado:
    linha 2 → a grade de projetos pequenos (↑ ↓ andam entre as fileiras da grade)

  Na aba Mídia:
    linha 0 → botões do Header
    linha 1 → quadrados das redes sociais
    linha 2 → botão "Ver perfil" / "Conectar" / "Ver canal"

  ← → (ou A D) andam dentro da linha
  ↑ ↓ (ou W S) trocam de linha
  Enter "clica" no que está selecionado
  Clicar com o mouse (ou tocar no celular) também seleciona e toca o som
*/

// Cada tecla vira uma direção
const DIRECOES: Record<string, "cima" | "baixo" | "esquerda" | "direita"> = {
  ArrowUp: "cima",
  ArrowDown: "baixo",
  ArrowLeft: "esquerda",
  ArrowRight: "direita",
  w: "cima",
  s: "baixo",
  a: "esquerda",
  d: "direita",
};

// Procura na página tudo que tem data-linha e agrupa por linha
function pegarLinhas(): HTMLElement[][] {
  const linhas: HTMLElement[][] = [];
  document.querySelectorAll<HTMLElement>("[data-linha]").forEach((el) => {
    const n = Number(el.dataset.linha);
    if (!linhas[n]) linhas[n] = [];
    linhas[n].push(el);
  });
  // tira os "buracos" (ex.: projeto sem link do GitHub não tem a linha 5),
  // assim ↓ pula direto para a próxima linha que existe
  return linhas.filter(Boolean);
}

// Ao trocar de linha, escolhe para onde ir:
// 1) se a linha tem um item marcado como "selected" (o card do carrossel), vai nele
// 2) senão, vai no item que está mais perto na horizontal (logo acima/abaixo de você)
function escolherNaLinha(linha: HTMLElement[], deOnde: HTMLElement): number {
  const selecionado = linha.findIndex((el) => el.classList.contains("selected"));
  if (selecionado !== -1) return selecionado;

  const centro = (el: HTMLElement) => {
    const caixa = el.getBoundingClientRect();
    return caixa.left + caixa.width / 2;
  };
  const meuCentro = centro(deOnde);
  let melhor = 0;
  linha.forEach((el, i) => {
    if (Math.abs(centro(el) - meuCentro) < Math.abs(centro(linha[melhor]) - meuCentro)) melhor = i;
  });
  return melhor;
}

// Quando uma linha "quebra" em várias fileiras na tela (ex.: a grade da Biblioteca,
// ou os blocos de Detalhes no celular), ↑ e ↓ andam entre essas fileiras primeiro.
// Devolve o item logo acima/abaixo (o mais perto na horizontal) ou null se não tiver.
function vizinhoNaMesmaLinha(linha: HTMLElement[], ativo: HTMLElement, paraBaixo: boolean): HTMLElement | null {
  const atual = ativo.getBoundingClientRect();
  const candidatos = linha.filter((el) => {
    const caixa = el.getBoundingClientRect();
    return paraBaixo ? caixa.top >= atual.bottom - 1 : caixa.bottom <= atual.top + 1;
  });
  if (candidatos.length === 0) return null;

  const distanciaVertical = (el: HTMLElement) => Math.abs(el.getBoundingClientRect().top - atual.top);
  const maisPerto = Math.min(...candidatos.map(distanciaVertical));
  const fileira = candidatos.filter((el) => distanciaVertical(el) - maisPerto < 2);
  return fileira[escolherNaLinha(fileira, ativo)];
}

// Ao entrar numa linha que ocupa várias fileiras na tela, começa pela fileira
// mais perto: a de cima quando desce, a de baixo quando sobe.
function fileiraDeEntrada(linha: HTMLElement[], descendo: boolean): HTMLElement[] {
  const caixas = linha.map((el) => el.getBoundingClientRect());
  if (descendo) {
    const topo = Math.min(...caixas.map((c) => c.top));
    return linha.filter((_, i) => caixas[i].top - topo < 2);
  }
  const fundo = Math.max(...caixas.map((c) => c.bottom));
  return linha.filter((_, i) => fundo - caixas[i].bottom < 2);
}

// Dá foco no elemento e rola a página para deixá-lo no meio da tela
function focar(el: HTMLElement) {
  el.focus({ preventScroll: true }); // preventScroll: não deixa o navegador bagunçar o carrossel
  const caixa = el.getBoundingClientRect();
  window.scrollBy({
    top: caixa.top - window.innerHeight / 2 + caixa.height / 2,
    behavior: "smooth",
  });
}

export function useNavegacao(linhaInicial = 1) {
  // Último elemento selecionado (para voltar nele se você clicar fora)
  const ultimo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // Quando a página abre, começa no primeiro card do carrossel.
    // Os cards só aparecem depois que os dados chegam (da API ou do exemplo),
    // então fica "de olho" na página até eles aparecerem.
    function focarInicio() {
      const inicio = pegarLinhas()[linhaInicial]?.[0];
      if (!inicio) return false;
      // só seleciona se a pessoa ainda não selecionou nada por conta própria
      if (document.activeElement === document.body) {
        inicio.focus({ preventScroll: true });
        ultimo.current = inicio;
      }
      return true;
    }
    const observador = new MutationObserver(() => {
      if (focarInicio()) observador.disconnect();
    });
    if (!focarInicio()) observador.observe(document.body, { childList: true, subtree: true });

    function handleKeyDown(event: KeyboardEvent) {
      // Ctrl/Alt/Cmd + tecla são atalhos do navegador: não mexe
      if (event.ctrlKey || event.altKey || event.metaKey) return;

      // Se um dia tiver campo de texto, digitar W/A/S/D não pode mover a seleção
      const alvoDoEvento = event.target;
      if (alvoDoEvento instanceof Element && alvoDoEvento.closest("input, textarea, select, [contenteditable]")) return;

      // key.length === 1 → é uma letra: transforma em minúscula (W e w valem igual)
      const tecla = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      const direcao = DIRECOES[tecla];
      if (!direcao) return;

      event.preventDefault(); // impede a página de rolar sozinha com as setas

      const linhas = pegarLinhas();

      // Descobre onde o foco está agora
      const ativo = document.activeElement as HTMLElement;
      let linha = linhas.findIndex((l) => l?.includes(ativo));

      if (linha === -1) {
        // nada selecionado (ex.: clicou no fundo): volta pro último ou pro começo
        const volta = ultimo.current?.isConnected ? ultimo.current : linhas[linhaInicial]?.[0];
        if (volta) {
          tocarSom();
          focar(volta);
          ultimo.current = volta;
        }
        return;
      }

      let coluna = linhas[linha].indexOf(ativo);

      // ↑/↓ dentro de uma linha que ocupa várias fileiras na tela
      if (direcao === "baixo" || direcao === "cima") {
        const vizinho = vizinhoNaMesmaLinha(linhas[linha], ativo, direcao === "baixo");
        if (vizinho) {
          tocarSom();
          focar(vizinho);
          ultimo.current = vizinho;
          return;
        }
      }

      if (direcao === "direita") coluna++;
      if (direcao === "esquerda") coluna--;
      if (direcao === "baixo" || direcao === "cima") {
        const novaLinha = Math.max(0, Math.min(linha + (direcao === "baixo" ? 1 : -1), linhas.length - 1));
        if (novaLinha === linha) return; // já está na primeira/última linha: fica parado
        linha = novaLinha;
        const fileira = fileiraDeEntrada(linhas[linha], direcao === "baixo");
        coluna = linhas[linha].indexOf(fileira[escolherNaLinha(fileira, ativo)]);
      }
      coluna = Math.max(0, Math.min(coluna, linhas[linha].length - 1)); // não sai da linha

      const alvo = linhas[linha][coluna];
      if (alvo === ativo) return; // bateu na borda: não toca som

      tocarSom();
      focar(alvo);
      ultimo.current = alvo;
    }

    // Enter nos cards (que são <div>) também "clica"
    // (nos <button> e <a> o navegador já faz isso sozinho)
    function handleEnter(event: KeyboardEvent) {
      if (event.key !== "Enter") return;
      const ativo = document.activeElement as HTMLElement;
      if (ativo?.dataset.linha !== undefined && ativo.tagName === "DIV") ativo.click();
    }

    // ---------- MOUSE / TOQUE ----------

    // Pega o item navegável que foi clicado (mesmo clicando na imagem dentro dele)
    function itemClicado(event: Event) {
      return (event.target as HTMLElement).closest<HTMLElement>("[data-linha]");
    }

    // Ao apertar o botão do mouse, o navegador tenta selecionar o item sozinho
    // e às vezes "arrasta" o carrossel junto. Aqui a gente impede isso…
    function handleMouseDown(event: MouseEvent) {
      if (itemClicado(event)) event.preventDefault();
    }

    // …e quem seleciona é a gente, no clique, tocando o som
    function handleClick(event: MouseEvent) {
      const item = itemClicado(event);
      if (!item) return;
      tocarSom();
      item.focus({ preventScroll: true });
      ultimo.current = item;
    }

    // Sempre que algo for selecionado (teclado, clique ou Tab), guarda quem foi
    function handleFocusIn(event: FocusEvent) {
      const item = event.target as HTMLElement;
      if (item.dataset?.linha !== undefined) ultimo.current = item;
    }

    // ---------- QUEM ESTÁ NAVEGANDO: TECLADO/CONTROLE OU MOUSE? ----------
    // Marca no <html> o jeito que a pessoa está usando agora (data-navegacao).
    // O CSS usa isso para mostrar a borda branca só onde ela está de verdade:
    //   teclado/controle → no item selecionado pelas setas
    //   mouse            → no card que está embaixo do cursor
    //   toque (celular)  → sem borda
    const raiz = document.documentElement;
    function modoTeclado(event: KeyboardEvent) {
      const tecla = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (DIRECOES[tecla] || tecla === "Tab" || tecla === "Enter") raiz.dataset.navegacao = "teclado";
    }
    function modoPonteiro(event: PointerEvent) {
      raiz.dataset.navegacao = event.pointerType === "mouse" ? "mouse" : "toque";
    }

    window.addEventListener("keydown", modoTeclado);
    window.addEventListener("pointermove", modoPonteiro);
    window.addEventListener("pointerdown", modoPonteiro);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keydown", handleEnter);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("click", handleClick);
    window.addEventListener("focusin", handleFocusIn);
    return () => {
      observador.disconnect();
      window.removeEventListener("keydown", modoTeclado);
      window.removeEventListener("pointermove", modoPonteiro);
      window.removeEventListener("pointerdown", modoPonteiro);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keydown", handleEnter);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("focusin", handleFocusIn);
    };
  }, [linhaInicial]);
}
