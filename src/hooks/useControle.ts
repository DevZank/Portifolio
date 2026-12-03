import { useEffect, useRef, useState } from "react";
import { tocarSom } from "../som";
import { focarDepoisDeTrocar } from "./atalhos";

/*
  CONTROLE DE VIDEOGAME (Xbox, PlayStation ou genérico)
  -----------------------------------------------------
  Usa a "Gamepad API", que já vem nos navegadores: não precisa instalar nada.
  Obs.: o navegador só "enxerga" o controle depois que você aperta
  algum botão dele com a página aberta.

  Direcional ou analógico esquerdo → mesmas setas do teclado
  A  (✕ no PlayStation)            → confirmar (igual Enter / clique)
  B  (◯ no PlayStation)            → voltar uma etapa (fecha o que está aberto, sobe ao topo
                                     ou volta para a aba anterior, como o "voltar" do navegador)
  X  (□ no PlayStation)            → descer para Detalhes (de novo: Capturas de tela)
  Y  (△ no PlayStation)            → abrir o perfil (currículo dentro do site)
  LB / RB  (L1 / R1)               → trocar de aba (Projetos ↔ Mídia), já com a seleção no carrossel
*/

// Número de cada botão no "layout padrão" dos controles
const BOTAO = { A: 0, B: 1, X: 2, Y: 3, LB: 4, RB: 5, CIMA: 12, BAIXO: 13, ESQUERDA: 14, DIREITA: 15 };

const ZONA_MORTA = 0.5;        // o analógico precisa passar da metade para contar
const ESPERA_REPETIR = 400;    // segurando a direção: espera 0,4s antes de repetir...
const INTERVALO_REPETIR = 150; // ...e depois repete a cada 0,15s

// Finge que uma seta do teclado foi apertada (assim reaproveita toda a navegação)
function apertarSeta(tecla: string) {
  const alvo = (document.activeElement as HTMLElement | null) ?? document.body;
  alvo.dispatchEvent(new KeyboardEvent("keydown", { key: tecla, bubbles: true, cancelable: true }));
}

// A: "clica" no que estiver selecionado
function confirmar() {
  const ativo = document.activeElement as HTMLElement | null;
  if (!ativo || ativo === document.body) return;

  // Links que abrem em aba nova (ex.: GitHub): alguns navegadores bloqueiam
  // abas novas vindas do controle; se bloquear, abre na mesma aba
  if (ativo instanceof HTMLAnchorElement && ativo.target === "_blank") {
    tocarSom();
    const novaAba = window.open(ativo.href, "_blank");
    if (novaAba) novaAba.opener = null;
    else window.location.href = ativo.href;
    return;
  }

  ativo.click();
}

// B, parte 1: se tiver algo aberto por cima (ex.: captura em tela cheia), fecha com um "Esc".
// Devolve true se fechou alguma coisa.
function fecharOQueEstiverAberto(): boolean {
  const esc = new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true });
  window.dispatchEvent(esc);
  return esc.defaultPrevented;
}

// LB / RB: "clica" na aba anterior / próxima do topo
// e já leva a seleção para o carrossel (assim não precisa descer para começar a mexer)
function trocarAba(passo: number) {
  const abas = Array.from(document.querySelectorAll<HTMLElement>(".header__button"));
  const atual = abas.findIndex((aba) => aba.classList.contains("header__selected-button"));
  const proxima = abas[atual + passo];
  if (!proxima) return;
  proxima.click();
  focarDepoisDeTrocar();
}

// Lê a direção: o direcional tem prioridade; senão, usa o analógico esquerdo
function lerDirecao(controle: Gamepad): string {
  const apertado = (n: number) => controle.buttons[n]?.pressed ?? false;
  if (apertado(BOTAO.CIMA)) return "ArrowUp";
  if (apertado(BOTAO.BAIXO)) return "ArrowDown";
  if (apertado(BOTAO.ESQUERDA)) return "ArrowLeft";
  if (apertado(BOTAO.DIREITA)) return "ArrowRight";

  const x = controle.axes[0] ?? 0;
  const y = controle.axes[1] ?? 0;
  if (Math.max(Math.abs(x), Math.abs(y)) < ZONA_MORTA) return "";
  if (Math.abs(x) > Math.abs(y)) return x > 0 ? "ArrowRight" : "ArrowLeft";
  return y > 0 ? "ArrowDown" : "ArrowUp";
}

// Qual controle é: muda só o desenho dos botões na tela (Y ou △, por exemplo)
export type TipoControle = "xbox" | "playstation";

function descobrirTipo(controle: Gamepad): TipoControle {
  // 054c é o código da Sony; os nomes variam de navegador para navegador
  return /054c|playstation|dualsense|dualshock/i.test(controle.id) ? "playstation" : "xbox";
}

// O que o site faz em cada botão "de atalho" (quem sabe das abas é o App)
export type AcoesControle = {
  voltar: () => void         // B (depois de tentar fechar o que está aberto)
  abrirPerfil: () => void    // Y
  irParaDetalhes: () => void // X
}

// Devolve o tipo do controle conectado (ou null sem controle), para mostrar as dicas na tela
export function useControle(acoes: AcoesControle): TipoControle | null {
  const [conectado, setConectado] = useState<TipoControle | null>(null);

  // guarda sempre a versão mais nova das ações (elas mudam quando a aba muda)
  const acoesAtuais = useRef(acoes);
  acoesAtuais.current = acoes;

  useEffect(() => {
    let quadro = 0;
    const antes: boolean[] = []; // como os botões estavam na leitura anterior
    let direcaoSegurada = "";
    let proximaRepeticao = 0;

    // O navegador não "avisa" quando um botão é apertado:
    // a gente lê o controle várias vezes por segundo
    function lerControle() {
      const controle = Array.from(navigator.getGamepads()).find((c) => c !== null);

      if (controle) {
        const acabouDeApertar = (n: number) => (controle.buttons[n]?.pressed ?? false) && !antes[n];

        // Direção (com repetição ao segurar)
        const direcao = lerDirecao(controle);
        const agora = performance.now();
        if (direcao !== direcaoSegurada) {
          direcaoSegurada = direcao;
          if (direcao) {
            apertarSeta(direcao);
            proximaRepeticao = agora + ESPERA_REPETIR;
          }
        } else if (direcao && agora >= proximaRepeticao) {
          apertarSeta(direcao);
          proximaRepeticao = agora + INTERVALO_REPETIR;
        }

        // Usou o controle (qualquer botão ou direção)? Avisa a página que é "modo teclado/controle",
        // assim a borda branca aparece onde a seleção está (sem isso, LB/RB/A/B/X/Y não mostravam a borda)
        const apertouAlgo = controle.buttons.some((_, i) => acabouDeApertar(i));
        if (apertouAlgo || direcao) document.documentElement.dataset.navegacao = "teclado";

        // Botões (só no momento em que são apertados, não enquanto segura)
        if (acabouDeApertar(BOTAO.A)) confirmar();
        if (acabouDeApertar(BOTAO.B) && !fecharOQueEstiverAberto()) {
          tocarSom();
          acoesAtuais.current.voltar();
        }
        if (acabouDeApertar(BOTAO.X)) {
          tocarSom();
          acoesAtuais.current.irParaDetalhes();
        }
        if (acabouDeApertar(BOTAO.Y)) {
          tocarSom();
          acoesAtuais.current.abrirPerfil();
        }
        if (acabouDeApertar(BOTAO.LB)) trocarAba(-1);
        if (acabouDeApertar(BOTAO.RB)) trocarAba(1);

        controle.buttons.forEach((botao, i) => (antes[i] = botao.pressed));
      }

      quadro = requestAnimationFrame(lerControle);
    }
    quadro = requestAnimationFrame(lerControle);

    // Liga/desliga as dicas quando o controle conecta ou desconecta
    function atualizarConexao() {
      const controle = Array.from(navigator.getGamepads()).find((c) => c !== null);
      setConectado(controle ? descobrirTipo(controle) : null);
    }
    window.addEventListener("gamepadconnected", atualizarConexao);
    window.addEventListener("gamepaddisconnected", atualizarConexao);

    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("gamepadconnected", atualizarConexao);
      window.removeEventListener("gamepaddisconnected", atualizarConexao);
    };
  }, []);

  return conectado;
}
