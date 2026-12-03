import "./Hero.css";
import type { Projeto } from "../../tipos";

type HeroProps = {
    projeto: Projeto
}

function Hero({ projeto }: HeroProps) {
    const etapa = projeto.etapas[projeto.etapaAtual] ?? "";
    const temSite = Boolean(projeto.site);

    // "Iniciar" abre o projeto no ar (se tiver o link)
    function iniciar() {
        if (!projeto.site) return;
        const novaAba = window.open(projeto.site, "_blank");
        if (novaAba) novaAba.opener = null;
        else window.location.href = projeto.site;
    }

    // "Exibir detalhes da etapa" e "...": descem a página até os Detalhes
    function irParaDetalhes(evento: { preventDefault: () => void }) {
        evento.preventDefault();
        const detalhes = document.getElementById("detalhes");
        if (!detalhes) return;
        detalhes.scrollIntoView({ behavior: "smooth", block: "start" });
        // a seleção (setas/controle) passa para o primeiro bloco dos Detalhes
        const primeiroBloco = detalhes.querySelector<HTMLElement>("[data-linha]");
        setTimeout(() => primeiroBloco?.focus({ preventScroll: true }), 0);
    }

    return (
        <div className="hero">
            <div className="hero__content">
                <div className="hero__content__text">
                    <span className="hero__content__text__role">{projeto.papel}</span>

                    <div className="hero__content__text__title">
                        <h1>{projeto.chamada}</h1>
                        <p>Etapa atual: {etapa}</p>
                    </div>

                    <a className="hero__content__text__link" href="#detalhes" data-linha={2} onClick={irParaDetalhes}>Exibir detalhes da etapa</a>
                </div>

                <div className="hero__content__buttons">
                    <button
                        className={`hero__content__buttons__button ${temSite ? "" : "hero__botao--indisponivel"}`}
                        data-linha={3}
                        aria-disabled={!temSite}
                        title={temSite ? "Abrir o projeto funcionando (nova aba)" : "Este projeto ainda não está no ar"}
                        onClick={iniciar}
                    >
                        Iniciar
                    </button>
                    <button className="" data-linha={3} onClick={irParaDetalhes} title="Ver detalhes do projeto" aria-label="Ver detalhes do projeto">...</button>
                </div>
            </div>
            <div className="hero__time">
                <div title="Horas dedicadas ao projeto"><img src="/clock.png" alt=""/> <span>{projeto.horas}h</span></div>
            </div>
        </div>
    )
}

export default Hero
