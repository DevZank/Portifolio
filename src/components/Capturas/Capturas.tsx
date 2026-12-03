import { useEffect, useRef, useState } from "react";
import "./Capturas.css";
import type { Captura } from "../../tipos";
import { IconeAmpliar, IconeAnterior, IconeFechar, IconeProxima } from "../../icones/Icones";

/*
  CAPTURAS DE TELA
  Grade com as capturas do projeto, embaixo de "Detalhes".
  - Quantas capturas tiver no backend, aparecem (a grade se ajusta sozinha)
  - Sem nenhuma captura, a seção inteira não aparece
  - Clicar (ou Enter / A no controle) abre a captura em tela cheia:
      ← → (ou A D / analógico) passam para a anterior/próxima
      Esc (ou B no controle) fecha
*/

// Linha da navegação (setas/controle) onde ficam as miniaturas
const LINHA_CAPTURAS = 6;

type CapturasProps = {
    capturas: Captura[]
    titulo: string    // nome do projeto (para o texto alternativo das imagens)
}

function Capturas({ capturas, titulo }: CapturasProps) {
    const [aberta, setAberta] = useState<number | null>(null); // posição da captura em tela cheia
    const miniaturas = useRef<(HTMLButtonElement | null)[]>([]);

    if (capturas.length === 0) return null;

    function fechar() {
        const posicao = aberta;
        setAberta(null);
        // a seleção volta para a miniatura que estava aberta
        if (posicao !== null) miniaturas.current[posicao]?.focus({ preventScroll: true });
    }

    return (
        <section className="capturas" aria-label="Capturas de tela">
            <h2>
                Capturas de tela <span className="capturas__total">{capturas.length}</span>
            </h2>

            <ul className="capturas__grade">
                {capturas.map((captura, i) => (
                    <li key={captura.imagem + i}>
                        <button
                            ref={(el) => { miniaturas.current[i] = el; }}
                            className="capturas__item"
                            data-linha={LINHA_CAPTURAS}
                            onClick={() => setAberta(i)}
                            title="Ampliar"
                        >
                            <img src={captura.imagem} alt={captura.legenda || `${titulo}: captura ${i + 1}`} loading="lazy" />
                            <span className="capturas__ampliar" aria-hidden="true"><IconeAmpliar tamanho={18} /></span>
                        </button>
                        {captura.legenda && <p className="capturas__legenda">{captura.legenda}</p>}
                    </li>
                ))}
            </ul>

            {aberta !== null && (
                <TelaCheia capturas={capturas} titulo={titulo} posicao={aberta} onMudar={setAberta} onFechar={fechar} />
            )}
        </section>
    );
}

type TelaCheiaProps = {
    capturas: Captura[]
    titulo: string
    posicao: number
    onMudar: (posicao: number) => void
    onFechar: () => void
}

// A captura grande, por cima de tudo
function TelaCheia({ capturas, titulo, posicao, onMudar, onFechar }: TelaCheiaProps) {
    const botaoFechar = useRef<HTMLButtonElement>(null);
    const captura = capturas[posicao];
    const total = capturas.length;
    const anterior = () => onMudar((posicao - 1 + total) % total); // da primeira, volta para a última
    const proxima = () => onMudar((posicao + 1) % total);          // da última, volta para a primeira

    // ao abrir: seleção no X e a página de trás para de rolar
    useEffect(() => {
        botaoFechar.current?.focus({ preventScroll: true });
        const antes = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => { document.body.style.overflow = antes; };
    }, []);

    // Teclado e controle: ouvimos ANTES da navegação do site (true = fase de captura),
    // assim as setas passam as capturas em vez de mexer na página de trás
    useEffect(() => {
        function aoApertar(evento: KeyboardEvent) {
            const tecla = evento.key.length === 1 ? evento.key.toLowerCase() : evento.key;
            const acoes: Record<string, () => void> = {
                ArrowLeft: anterior, a: anterior,
                ArrowRight: proxima, d: proxima,
                Escape: onFechar,
                ArrowUp: () => {}, ArrowDown: () => {}, w: () => {}, s: () => {}, // trava a página de trás
            };
            const acao = acoes[tecla];
            if (!acao) return;
            evento.preventDefault();
            evento.stopImmediatePropagation();
            acao();
        }
        window.addEventListener("keydown", aoApertar, true);
        return () => window.removeEventListener("keydown", aoApertar, true);
    });

    return (
        <div
            className="tela-cheia"
            role="dialog"
            aria-modal="true"
            aria-label={`Captura ${posicao + 1} de ${total}`}
            onClick={(e) => { if (e.target === e.currentTarget) onFechar(); }} // clicar no escuro fecha
        >
            <button ref={botaoFechar} className="tela-cheia__fechar" onClick={onFechar} aria-label="Fechar">
                <IconeFechar tamanho={22} />
            </button>

            {total > 1 && (
                <button className="tela-cheia__seta tela-cheia__seta--esquerda" onClick={anterior} aria-label="Captura anterior">
                    <IconeAnterior tamanho={26} />
                </button>
            )}

            <figure className="tela-cheia__figura" key={posicao}>
                <img src={captura.imagem} alt={captura.legenda || `${titulo}: captura ${posicao + 1}`} />
                <figcaption>
                    {captura.legenda && <span>{captura.legenda}</span>}
                    <small>{posicao + 1} / {total}</small>
                </figcaption>
            </figure>

            {total > 1 && (
                <button className="tela-cheia__seta tela-cheia__seta--direita" onClick={proxima} aria-label="Próxima captura">
                    <IconeProxima tamanho={26} />
                </button>
            )}
        </div>
    );
}

export default Capturas;
