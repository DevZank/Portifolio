import "./Explorar.css";
import type { Projeto } from "../../tipos";

/*
  Os textos e ícones daqui vêm do projeto selecionado no carrossel
  (dados da API ou de src/dados/exemplo.ts).
*/

// Texto que aparece embaixo de cada etapa (calculado sozinho pela etapaAtual)
const STATUS = {
    feita: "Concluída",
    atual: "Em andamento",
    proxima: "A seguir",
};

// Endereço de onde os ícones são baixados
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/";

// O ícone pode ser um caminho do devicon ("react/react-original.svg") ou um link completo
function linkDoIcone(icone: string) {
    return icone.startsWith("http") || icone.startsWith("/") ? icone : DEVICON + icone;
}

type ExplorarProps = {
    projeto: Projeto
}

function Explorar({ projeto }: ExplorarProps) {
    return (
        <div className="explorar" id="detalhes">
            <h2>Detalhes</h2>

            <div className="explorar__blocos">
                {/* ESQUERDA: descrição */}
                <section className="explorar__bloco" tabIndex={0} data-linha={4}>
                    <h3 className="explorar__bloco-titulo">Sobre o projeto</h3>
                    <p className="explorar__descricao">{projeto.descricao}</p>
                </section>

                {/* MEIO: tecnologias */}
                <section className="explorar__bloco" tabIndex={0} data-linha={4}>
                    <h3 className="explorar__bloco-titulo">Tecnologias</h3>
                    <ul className="explorar__stacks">
                        {projeto.stacks.map((stack) => (
                            <li key={stack.nome} className="explorar__stack">
                                <img src={linkDoIcone(stack.icone)} alt="" loading="lazy" />
                                <span>{stack.nome}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* DIREITA: andamento + GitHub */}
                <section className="explorar__bloco" tabIndex={0} data-linha={4}>
                    <h3 className="explorar__bloco-titulo">Andamento</h3>
                    <ol className="explorar__etapas">
                        {projeto.etapas.map((etapa, i) => {
                            const status =
                                i < projeto.etapaAtual ? "feita" :
                                i === projeto.etapaAtual ? "atual" : "proxima";

                            return (
                                <li key={i} className={`explorar__etapa explorar__etapa--${status}`}>
                                    <span className="explorar__etapa-nome">{etapa}</span>
                                    <span className="explorar__etapa-status">{STATUS[status]}</span>
                                </li>
                            );
                        })}
                    </ol>

                    {/* Só aparece se o projeto tiver link do GitHub */}
                    {projeto.github && (
                    <a className="explorar__github" href={projeto.github} target="_blank" rel="noreferrer" data-linha={5}>
                        <img src={DEVICON + "github/github-original.svg"} alt="" />
                        <span className="explorar__github-texto">
                            <strong>GitHub</strong>
                            <small>Ver o código do projeto</small>
                        </span>
                        <span className="explorar__github-seta" aria-hidden="true">↗</span>
                    </a>
                    )}
                </section>
            </div>
        </div>
    )
}

export default Explorar