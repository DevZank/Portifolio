import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import "./BoasVindas.css";
import {
    IconeContato, IconeControle, IconeFechar, IconeMouse,
    IconePerfil, IconeProjetos, IconeRolar, IconeSetas,
} from "../../icones/Icones";

/*
  GUIA DE BOAS-VINDAS
  Para quem nunca viu a tela de um PS5: mostra em poucas linhas onde está cada coisa.
  - Aparece só na PRIMEIRA visita (fica salvo no navegador, chave "portfolio_guia_visto")
  - Enquanto a pessoa não passa o mouse (ou o foco) por cima, a borda "pisca" de leve
  - Fecha no botão, no X ou com a tecla Esc, e não aparece mais
  - Não tranca a página: dá para navegar com ele aberto
*/

const CHAVE = "portfolio_guia_visto";

function jaViu() {
    try { return localStorage.getItem(CHAVE) === "sim"; } catch { return false; }
}

// Cada linha do guia: ícone + título + explicação curta
const PASSOS: { icone: ReactNode; titulo: string; texto: string }[] = [
    { icone: <IconeProjetos />, titulo: "Projetos", texto: "Escolha um card no topo da página" },
    { icone: <IconeRolar />,    titulo: "Detalhes", texto: "Role para ver tecnologias, etapas e GitHub" },
    { icone: <IconePerfil />,   titulo: "Perfil",   texto: "Clique na minha foto para ver o currículo" },
    { icone: <IconeContato />,  titulo: "Contato",  texto: "Redes e e-mail ficam na aba Mídia" },
];

function BoasVindas() {
    const [aberto, setAberto] = useState(() => !jaViu());
    const [notado, setNotado] = useState(false); // a pessoa já passou o mouse por cima?

    function fechar() {
        setAberto(false);
        try { localStorage.setItem(CHAVE, "sim"); } catch { /* sem localStorage: tudo bem */ }
    }

    // Esc fecha
    useEffect(() => {
        if (!aberto) return;
        function aoApertar(evento: KeyboardEvent) {
            if (evento.key === "Escape") fechar();
        }
        window.addEventListener("keydown", aoApertar);
        return () => window.removeEventListener("keydown", aoApertar);
    }, [aberto]);

    if (!aberto) return null;

    return (
        <aside
            className={`boas-vindas ${notado ? "" : "boas-vindas--chamando"}`}
            role="dialog"
            aria-labelledby="boas-vindas-titulo"
            onMouseEnter={() => setNotado(true)}
            onFocus={() => setNotado(true)}
        >
            <header className="boas-vindas__topo">
                <div>
                    <span className="boas-vindas__selo">Como navegar</span>
                    <h2 id="boas-vindas-titulo" className="boas-vindas__titulo">Bem-vindo ao meu portfólio</h2>
                </div>
                <button className="boas-vindas__fechar" onClick={fechar} aria-label="Fechar guia">
                    <IconeFechar tamanho={18} />
                </button>
            </header>

            <p className="boas-vindas__resumo">
                A página imita a tela inicial de um videogame. Em resumo:
            </p>

            <ul className="boas-vindas__passos">
                {PASSOS.map((passo) => (
                    <li key={passo.titulo}>
                        <span className="boas-vindas__icone">{passo.icone}</span>
                        <span>
                            <strong>{passo.titulo}</strong>
                            <small>{passo.texto}</small>
                        </span>
                    </li>
                ))}
            </ul>

            <footer className="boas-vindas__rodape">
                <span className="boas-vindas__comandos" title="Funciona com mouse, setas do teclado ou controle">
                    <span className="boas-vindas__tecla"><IconeMouse tamanho={16} /></span>
                    <span className="boas-vindas__tecla"><IconeSetas tamanho={16} /></span>
                    <span className="boas-vindas__tecla"><IconeControle tamanho={16} /></span>
                    <small>Mouse, setas ou controle</small>
                </span>
                <button className="boas-vindas__ok" onClick={fechar}>Entendi</button>
            </footer>
        </aside>
    );
}

export default BoasVindas;
