import "./Curriculo.css";
import { Carregando, ErroAoCarregar } from "../Estado/Estado";
import { useDados } from "../../hooks/useDados";
import { buscarPerfil } from "../../servicos/api";

/*
  CURRÍCULO
  ---------
  Abre ao clicar na sua foto, lá no topo.
  Os dados vêm do backend (aba "Currículo" do painel /admin)
  ou de src/dados/exemplo.ts, enquanto não tiver API.
  Cada seção pode ser escondida no painel, e seções vazias também somem.

  Navegação: linha 1 = botões do topo · linha 2 = as seções
*/

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/";

// O ícone pode ser um caminho do devicon ou um link completo
function linkDoIcone(icone: string) {
    return icone.startsWith("http") || icone.startsWith("/") ? icone : DEVICON + icone;
}

// Bandeira do país a partir do código de 2 letras (br, us...)
function linkDaBandeira(codigo: string) {
    return `https://flagcdn.com/w80/${codigo.toLowerCase()}.png`;
}

function abrir(url: string) {
    const novaAba = window.open(url, "_blank");
    if (novaAba) novaAba.opener = null;
    else window.location.href = url;
}

type CurriculoProps = {
    onVoltar: () => void
}

function Curriculo({ onVoltar }: CurriculoProps) {
    const { dados: perfil, carregando, erro, recarregar } = useDados(buscarPerfil);

    if (carregando) return <Carregando />;
    if (erro || !perfil) return <ErroAoCarregar mensagem={erro ?? ""} onTentarDeNovo={recarregar} />;

    const { secoes } = perfil;
    const mostrar = {
        sobre: secoes.sobre && perfil.sobre.trim() !== "",
        experiencia: secoes.experiencia && perfil.experiencias.length > 0,
        tecnologias: secoes.tecnologias && perfil.tecnologias.length > 0,
        formacao: secoes.formacao && perfil.formacao.length > 0,
        cursos: secoes.cursos && perfil.cursos.length > 0,
        idiomas: secoes.idiomas && perfil.idiomas.length > 0,
    };

    return (
        <div className="curriculo">
            {/* ---------- TOPO: foto, nome, título, local ---------- */}
            <header className="curriculo__topo">
                <img className="curriculo__foto" src={perfil.foto} alt={`Foto de ${perfil.nome}`} />

                <div className="curriculo__identidade">
                    <h1>{perfil.nome}</h1>
                    {perfil.titulo && <p className="curriculo__titulo">{perfil.titulo}</p>}
                    {perfil.local && (
                        <p className="curriculo__local">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                            </svg>
                            {perfil.local}
                        </p>
                    )}
                </div>

                <div className="curriculo__acoes">
                    <button className="curriculo__botao" data-linha={1} onClick={onVoltar}>← Voltar</button>
                    {perfil.curriculo && (
                        <button
                            className="curriculo__botao curriculo__botao--principal"
                            data-linha={1}
                            onClick={() => abrir(perfil.curriculo!)}
                        >
                            Currículo em PDF ↗
                        </button>
                    )}
                </div>
            </header>

            {/* ---------- SEÇÕES ---------- */}
            <div className="curriculo__grade">
                {mostrar.sobre && (
                    <section className="curriculo__secao curriculo__secao--inteira" tabIndex={0} data-linha={2}>
                        <h2>Sobre mim</h2>
                        <p className="curriculo__texto">{perfil.sobre}</p>
                    </section>
                )}

                {mostrar.experiencia && (
                    <section className="curriculo__secao curriculo__secao--inteira" tabIndex={0} data-linha={2}>
                        <h2>Experiência profissional</h2>
                        {perfil.experiencias.map((exp, i) => (
                            <article key={i} className="curriculo__experiencia">
                                {exp.logo ? (
                                    <img className="curriculo__logo" src={exp.logo} alt={exp.empresa} />
                                ) : (
                                    <div className="curriculo__logo curriculo__logo--letra" aria-hidden="true">
                                        {exp.empresa.charAt(0)}
                                    </div>
                                )}
                                <div>
                                    <div className="curriculo__experiencia-topo">
                                        <h3>{exp.cargo}</h3>
                                        {exp.periodo && <span className="curriculo__etiqueta">{exp.periodo}</span>}
                                    </div>
                                    <p className="curriculo__empresa">{exp.empresa}</p>
                                    <ul className="curriculo__atividades">
                                        {exp.atividades.map((atividade, j) => <li key={j}>{atividade}</li>)}
                                    </ul>
                                </div>
                            </article>
                        ))}
                    </section>
                )}

                {mostrar.tecnologias && (
                    <section className="curriculo__secao" tabIndex={0} data-linha={2}>
                        <h2>Tecnologias</h2>
                        <ul className="curriculo__tecnologias">
                            {perfil.tecnologias.map((tec) => (
                                <li key={tec.nome}>
                                    <img src={linkDoIcone(tec.icone)} alt="" loading="lazy" />
                                    <span>{tec.nome}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {mostrar.formacao && (
                    <section className="curriculo__secao" tabIndex={0} data-linha={2}>
                        <h2>Formação acadêmica</h2>
                        <ul className="curriculo__linha-do-tempo">
                            {perfil.formacao.map((f, i) => (
                                <li key={i}>
                                    <strong>{f.curso}</strong>
                                    <span>{f.instituicao}</span>
                                    <small>{[f.periodo, f.detalhe].filter(Boolean).join(" · ")}</small>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {mostrar.cursos && (
                    <section className="curriculo__secao" tabIndex={0} data-linha={2}>
                        <h2>Cursos e certificações</h2>
                        <ul className="curriculo__cursos">
                            {perfil.cursos.map((c, i) => (
                                <li key={i}>
                                    <strong>{c.nome}</strong>
                                    <small>{[c.instituicao, c.ano].filter(Boolean).join(" · ")}</small>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {mostrar.idiomas && (
                    <section className="curriculo__secao" tabIndex={0} data-linha={2}>
                        <h2>Idiomas</h2>
                        <ul className="curriculo__idiomas">
                            {perfil.idiomas.map((idioma) => (
                                <li key={idioma.idioma}>
                                    <img src={linkDaBandeira(idioma.bandeira)} alt="" />
                                    <span>{idioma.idioma}</span>
                                    <span className="curriculo__etiqueta">{idioma.nivel}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>
        </div>
    )
}

export default Curriculo
