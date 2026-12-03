/*
  ATALHOS DO CONTROLE (B, X e Y)
  Funções que mexem na página: rolar, e deixar a seleção (foco) no lugar certo.
  Quem decide QUANDO usar cada uma é o App (ele sabe qual aba está aberta).
*/

// Onde a seleção começa numa aba: no card escolhido do carrossel
// ou no primeiro item da página (ex.: Mídia, Currículo)
function acharInicio() {
    return (
        document.querySelector<HTMLElement>(".card.selected") ??
        document.querySelector<HTMLElement>('[data-linha="1"]')
    );
}

// Põe a seleção no começo da página (se não achar nada, na aba do topo)
export function focarInicio() {
    const alvo = acharInicio() ?? document.querySelector<HTMLElement>(".header__selected-button");
    alvo?.focus({ preventScroll: true });
}

// Igual ao focarInicio, mas espera a aba nova aparecer (ela pode estar carregando
// os dados da API): tenta a cada 50 ms, por até 1,5 s
export function focarInicioQuandoAparecer() {
    let tentativas = 0;
    function tentar() {
        const alvo = acharInicio();
        if (alvo) alvo.focus({ preventScroll: true });
        else if (++tentativas < 30) setTimeout(tentar, 50);
        else focarInicio();
    }
    setTimeout(tentar, 30);
}

// A página está rolada para baixo?
export function estaRolada() {
    return window.scrollY > 80;
}

// Volta para o topo da página, com a seleção no começo
export function subirAoTopo() {
    window.scrollTo({ top: 0, behavior: "smooth" });
    focarInicio();
}

// Depois de trocar de aba, espera a aba nova aparecer e põe a seleção no começo dela
export function focarDepoisDeTrocar() {
    window.scrollTo({ top: 0 });
    focarInicioQuandoAparecer();
}

// Desce até uma seção e põe a seleção no primeiro item dela
function irPara(secao: Element) {
    secao.scrollIntoView({ behavior: "smooth", block: "start" });
    secao.querySelector<HTMLElement>("[data-linha]")?.focus({ preventScroll: true });
}

// X: Detalhes → (de novo) Capturas de tela → (de novo) Detalhes...
// Com o card Biblioteca selecionado, vai para a grade da Biblioteca.
export function descerParaDetalhes() {
    const detalhes = document.getElementById("detalhes");
    const capturas = document.querySelector(".capturas");
    const ativo = document.activeElement;

    if (!detalhes) {
        const biblioteca = document.querySelector(".biblioteca");
        if (biblioteca) irPara(biblioteca);
        return;
    }

    // já está em Detalhes e o projeto tem capturas? vai para as capturas
    if (capturas && detalhes.contains(ativo)) irPara(capturas);
    else irPara(detalhes);
}
