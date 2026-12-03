import "./Header.css";
import { useState, useEffect } from "react";
import { useDados } from "../../hooks/useDados";
import { buscarPerfil } from "../../servicos/api";
import type { TipoControle } from "../../hooks/useControle";

// As duas abas do topo
export type Aba = "projetos" | "midia" | "curriculo";

// Link do currículo (abre ao clicar no ícone de documento do topo)
const LINK_CURRICULO = "https://drive.google.com/file/d/18x_XVgqzzjvTBMeGG_nnOa4ZEP3zS4zd/view?usp=sharing";

function abrirCurriculo() {
    const novaAba = window.open(LINK_CURRICULO, "_blank");
    if (novaAba) novaAba.opener = null;            // segurança: a página nova não mexe no seu site
    else window.location.href = LINK_CURRICULO;    // se o navegador bloquear a aba nova, abre aqui mesmo
}

type HeaderProps = {
    aba: Aba                          // qual aba está aberta agora
    onTrocarAba: (aba: Aba) => void   // avisa o App quando clicar numa aba
    controle?: TipoControle | null    // controle conectado: mostra o botão de atalho (Y / △) no perfil
}

// "Isaac Martins de Jesus Silva" → "Isaac Silva" (primeiro e último nome)
function nomeCurto(nome: string) {
    const partes = nome.trim().split(/\s+/);
    return partes.length > 1 ? `${partes[0]} ${partes[partes.length - 1]}` : partes[0];
}

function Header({ aba, onTrocarAba, controle = null }: HeaderProps) {
    // nome e foto vêm do currículo (a mesma busca da página de currículo, não busca duas vezes)
    const { dados: perfil } = useDados(buscarPerfil);
    const nome = perfil?.nome ? nomeCurto(perfil.nome) : "Meu perfil";
    const foto = perfil?.foto || "/user.jpeg";

    const [now, setNow] = useState(new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }));
    useEffect(() => {
        const id = setInterval(() => {
            setNow(new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }));
        }, 1000);

        return () => clearInterval(id);
    }, []);

    return (
        <header className="header">
            <div className="header__buttons">
                {/* A aba aberta ganha a classe header__selected-button (fica branca e maior) */}
                <button
                    className={`header__button ${aba === "projetos" ? "header__selected-button" : ""}`}
                    data-linha={0}
                    onClick={() => onTrocarAba("projetos")}
                >
                    Projetos
                </button>
                <button
                    className={`header__button ${aba === "midia" ? "header__selected-button" : ""}`}
                    data-linha={0}
                    onClick={() => onTrocarAba("midia")}
                    title="Redes sociais, currículo e contato"
                >
                    Mídia
                </button>
            </div>
            <nav> 
                <div className="header__nav-buttons">
                    <button data-linha={0} onClick={abrirCurriculo} title="Baixar currículo (PDF)" aria-label="Baixar currículo (PDF)"><img src="/document.png" alt=""/></button>
                </div>

                {/* Perfil em destaque: foto + nome + "Ver perfil", para ficar claro que é clicável */}
                <button
                    className={`header__perfil ${aba === "curriculo" ? "header__perfil--aberto" : ""}`}
                    data-linha={0}
                    onClick={() => onTrocarAba("curriculo")}
                    title="Ver meu perfil e currículo"
                >
                    <span className="header__perfil-foto">
                        <img src={foto} alt="" />
                        {/* com controle conectado: mostra que o Y (△ no PlayStation) abre o perfil */}
                        {controle && (
                            <b className={`header__perfil-atalho header__perfil-atalho--${controle}`} aria-label="Atalho: botão Y">
                                {controle === "playstation" ? "△" : "Y"}
                            </b>
                        )}
                    </span>
                    <span className="header__perfil-texto">
                        <strong>{nome}</strong>
                        <small>Ver perfil →</small>
                    </span>
                </button>

                <span className="header__time">{now}</span>
            </nav>
        </header>
    )
}

export default Header;