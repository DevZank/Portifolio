import "./Midia.css";
import { useState } from "react";
import type { CSSProperties } from "react";
import Card from "../Card/Card";
import { Carregando, ErroAoCarregar, Vazio } from "../Estado/Estado";
import { useDados } from "../../hooks/useDados";
import { buscarRedes } from "../../servicos/api";

/*
  Aba "Mídia": redes sociais, currículo e contato.
  Os dados vêm da API (ou de src/dados/exemplo.ts, enquanto não tiver API).
*/

// Abre o link do botão:
// e-mail ("mailto:") abre o app de e-mail; o resto abre numa aba nova
function abrir(url: string) {
    if (url.startsWith("mailto:")) {
        window.location.href = url;
    } else {
        const novaAba = window.open(url, "_blank");
        if (novaAba) novaAba.opener = null; // segurança: a página nova não mexe no seu site
        else window.location.href = url;    // se o navegador bloquear a aba nova (ex.: pelo controle), abre aqui mesmo
    }
}

function Midia() {
    const { dados: redes, carregando, erro, recarregar } = useDados(buscarRedes);

    // Qual item está selecionado no carrossel (0 = o primeiro da lista)
    const [selectedIndex, setSelectedIndex] = useState(0);

    if (carregando) return <Carregando />;
    if (erro || !redes) return <ErroAoCarregar mensagem={erro ?? ""} onTentarDeNovo={recarregar} />;
    if (redes.length === 0) return <Vazio texto="Nenhuma rede cadastrada ainda." />;

    const rede = redes[selectedIndex] ?? redes[0];

    return (
        <div className="midia">
            {/* Carrossel das redes: usa o mesmo visual do carrossel de projetos */}
            <div className="carrossel">
                <div className="carrossel-trilha" style={{ "--index": selectedIndex } as CSSProperties}>
                    {redes.map((r, i) => (
                        <Card
                            key={r.id}
                            title={r.nome}
                            imageSrc={r.icone}
                            cor={r.cor}
                            selected={selectedIndex === i}
                            onFocus={() => setSelectedIndex(i)}
                        />
                    ))}
                </div>
            </div>

            {/* Informações da rede selecionada: usa o mesmo visual do Hero */}
            <div className="hero">
                <div className="hero__content">
                    <div className="hero__content__text">
                        <span>{rede.tipo}</span>

                        <div className="hero__content__text__title">
                            <h1>{rede.nome}</h1>
                            <p>{rede.usuario}</p>
                        </div>

                        <p className="midia__descricao">{rede.descricao}</p>
                    </div>

                    <div className="hero__content__buttons">
                        <button
                            className="hero__content__buttons__button"
                            data-linha={2}
                            onClick={() => abrir(rede.url)}
                        >
                            {rede.botao} ↗
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Midia
