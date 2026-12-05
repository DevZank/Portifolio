import "./Explorar.css";
import type { CSSProperties } from "react";
import type { Projeto } from "../../tipos";

/*
  Os textos e ícones daqui vêm do projeto selecionado no carrossel
  (dados da API ou de src/dados/exemplo.ts).
*/

// Endereço de onde os ícones são baixados
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/";

// O ícone pode ser um caminho do devicon ("react/react-original.svg") ou um link completo
function linkDoIcone(icone: string) {
    return icone.startsWith("http") || icone.startsWith("/") ? icone : DEVICON + icone;
}

// Nome que cabe numa linha: "Isaac Martins Silva" → "Isaac Silva";
// se ainda ficar comprido (mais de 14 letras), só o primeiro nome: "Maria Albuquerque" → "Maria"
// (com muita gente, em 3 colunas, sempre só o primeiro nome)
function nomeCurto(nome: string, soPrimeiroNome: boolean) {
    const partes = nome.trim().split(/\s+/);
    if (partes.length === 1 || soPrimeiroNome) return partes[0];
    const primeiroEUltimo = `${partes[0]} ${partes[partes.length - 1]}`;
    return primeiroEUltimo.length <= 14 ? primeiroEUltimo : partes[0];
}

// Quantas colunas e qual o tamanho máximo da foto, de acordo com quantas pessoas são.
// Até 6 pessoas: 2 colunas, para as fotos e os nomes terem espaço.
// Número ímpar: a última pessoa fica centralizada (o CSS cuida disso).
function arrumacaoDosDevs(quantidade: number) {
    if (quantidade <= 2) return { colunas: 2, foto: 120 };
    if (quantidade <= 4) return { colunas: 2, foto: 100 };
    if (quantidade <= 6) return { colunas: 2, foto: 84 };
    return { colunas: 3, foto: 72 };
}

type ExplorarProps = {
    projeto: Projeto
}

function Explorar({ projeto }: ExplorarProps) {
    // Projeto em equipe (2 ou mais pessoas): 3 colunas, com o bloco Desenvolvedores.
    // Projeto de uma pessoa só: 2 colunas (Sobre o projeto + Tecnologias).
    const desenvolvedores = projeto.desenvolvedores ?? [];
    const emEquipe = desenvolvedores.length > 1;
    const { colunas, foto } = arrumacaoDosDevs(desenvolvedores.length);

    return (
        <div className="explorar" id="detalhes">
            <h2>Detalhes</h2>

            <div className={`explorar__blocos ${emEquipe ? "explorar__blocos--tres" : "explorar__blocos--dois"}`}>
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

                {/* DIREITA: quem fez o projeto (só aparece se tiver 2 ou mais pessoas) */}
                {emEquipe && (
                <section className="explorar__bloco" aria-label="Desenvolvedores">
                    <h3 className="explorar__bloco-titulo">
                        Desenvolvedores <span className="explorar__total">{desenvolvedores.length}</span>
                    </h3>
                    <ul className="explorar__devs" style={{ "--colunas": colunas, "--foto": `${foto}px` } as CSSProperties}>
                        {desenvolvedores.map((dev) => (
                            <li key={dev.usuario}>
                                <a
                                    className="explorar__dev"
                                    href={`https://github.com/${dev.usuario}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    data-linha={4}
                                    title={`${dev.nome || dev.usuario}: ver o GitHub`}
                                >
                                    <img src={`https://github.com/${dev.usuario}.png?size=240`} alt="" loading="lazy" />
                                    <span className="explorar__dev-nome">{dev.nome ? nomeCurto(dev.nome, colunas > 2) : dev.usuario}</span>
                                    <small>@{dev.usuario}</small>
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>
                )}
            </div>
        </div>
    )
}

export default Explorar