import { useEffect, useRef, useState } from "react";

/*
  MÚSICA DE FUNDO
  - Toca em loop a música do card selecionado
  - Ao trocar de card, a antiga vai abaixando e a nova vai subindo (sem corte seco)
  - O volume vem do controle no canto da tela (começa em 30%)

  REGRA DOS NAVEGADORES (autoplay):
  Nenhum navegador deixa um site tocar som antes da pessoa interagir com a página
  (clicar, tocar na tela ou apertar uma tecla). É uma proteção contra sites barulhentos
  e não tem como desligar pelo código. Então:
  1. a gente TENTA tocar assim que o site abre (às vezes o navegador deixa,
     ex.: quando a pessoa já interagiu com o site antes);
  2. se o navegador bloquear, a música começa na primeira interação, qualquer uma
     (clique, toque, tecla), e o site mostra uma dica avisando isso.
*/

const DURACAO_FADE = 1200; // tempo da transição, em milissegundos

// Áudios que estão no meio de uma transição (aí o volume é controlado pelo fade)
const emTransicao = new WeakSet<HTMLAudioElement>();

// Muda o volume aos poucos até o alvo; no fim, chama "depois".
// "alvo" é uma função para acompanhar o controle de volume se a pessoa mexer durante o fade.
function fade(audio: HTMLAudioElement, alvo: () => number, depois?: () => void) {
    const inicio = audio.volume;
    const comeco = performance.now();
    emTransicao.add(audio);
    function passo(agora: number) {
        // Math.max/min: mantém tudo entre 0 e 1 (o navegador recusa volume fora disso)
        const progresso = Math.max(0, Math.min(1, (agora - comeco) / DURACAO_FADE));
        audio.volume = Math.max(0, Math.min(1, inicio + (alvo() - inicio) * progresso));
        if (progresso < 1) {
            requestAnimationFrame(passo);
        } else {
            emTransicao.delete(audio);
            depois?.();
        }
    }
    requestAnimationFrame(passo);
}

function silenciar(audio: HTMLAudioElement) {
    fade(audio, () => 0, () => {
        audio.pause();
        audio.removeAttribute("src"); // libera o arquivo da memória
        audio.load();
    });
}

/*
  musica: caminho do mp3 (ou undefined = sem música)
  volume: de 0 a 1
  Devolve "bloqueada": true quando o navegador ainda não deixou tocar
  (o site usa isso para mostrar a dica "clique para ouvir").
*/
export function useMusica(musica: string | undefined, volume: number) {
    const tocando = useRef<HTMLAudioElement | null>(null);
    const [bloqueada, setBloqueada] = useState(false);

    // guarda o volume atual num lugar que o fade consegue ler a qualquer momento
    const volumeAtual = useRef(volume);
    volumeAtual.current = volume;

    // Troca de música (quando muda o card selecionado)
    useEffect(() => {
        // a música anterior vai abaixando até sumir
        if (tocando.current) silenciar(tocando.current);
        tocando.current = null;
        setBloqueada(false);
        if (!musica) return;

        const audio = new Audio(musica);
        audio.loop = true;
        audio.preload = "auto";
        audio.volume = 0;
        tocando.current = audio;

        function tocar() {
            audio.play()
                .then(() => {
                    setBloqueada(false);
                    fade(audio, () => volumeAtual.current);
                })
                .catch(() => setBloqueada(true)); // o navegador bloqueou: espera a primeira interação
        }
        tocar(); // tenta já, assim que o site abre

        // se o navegador bloqueou, tenta de novo na primeira interação (qualquer uma)
        const eventos = ["pointerdown", "keydown", "touchstart"] as const;
        function naPrimeiraInteracao() {
            if (audio.paused && tocando.current === audio) tocar();
        }
        eventos.forEach((e) => window.addEventListener(e, naPrimeiraInteracao));

        return () => {
            eventos.forEach((e) => window.removeEventListener(e, naPrimeiraInteracao));
        };
    }, [musica]);

    // Mexeu no controle de volume: aplica na hora (se não estiver no meio de uma transição)
    useEffect(() => {
        const audio = tocando.current;
        if (audio && !audio.paused && !emTransicao.has(audio)) {
            audio.volume = volume;
        }
    }, [volume]);

    return { bloqueada };
}
