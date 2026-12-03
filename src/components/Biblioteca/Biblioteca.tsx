import type { CSSProperties } from "react";
import "./Biblioteca.css";
import { Carregando, ErroAoCarregar, Vazio } from "../Estado/Estado";
import { useDados } from "../../hooks/useDados";
import { buscarBiblioteca } from "../../servicos/api";
import { degradeDe, letraDe } from "./letra";

/*
  BIBLIOTECA (igual à "Biblioteca de jogos" do PS5)
  Aparece embaixo do carrossel quando o card "Biblioteca" está selecionado.
  Mostra os projetos pequenos numa grade: ícone + nome completo embaixo.
  Sem imagem cadastrada, o ícone é a primeira letra do nome num degradê colorido.
  Os itens são cadastrados no painel /admin, na aba "Biblioteca".
*/

// Linha da navegação (setas/controle) onde ficam os itens da grade
const LINHA_DA_GRADE = 2;

function Biblioteca() {
    const { dados: itens, carregando, erro, recarregar } = useDados(buscarBiblioteca);

    if (carregando) return <Carregando />;
    if (erro || !itens) {
        return <ErroAoCarregar mensagem={erro ?? ""} onTentarDeNovo={recarregar} linha={LINHA_DA_GRADE} />;
    }

    return (
        <section className="biblioteca">
            <h2 className="biblioteca__titulo">
                Biblioteca <span className="biblioteca__total">{itens.length}</span>
            </h2>

            {itens.length === 0 ? (
                <Vazio texto="Nenhum projeto na biblioteca ainda." />
            ) : (
                <ul className="biblioteca__grade">
                    {itens.map((item, posicao) => (
                        <li key={item.id}>
                            <a
                                className="biblioteca__item"
                                href={item.link}
                                target="_blank"
                                rel="noreferrer"
                                data-linha={LINHA_DA_GRADE}
                                aria-label={item.nome || item.link}
                                title={item.nome}
                            >
                                {item.imagem ? (
                                    <img src={item.imagem} alt="" loading="lazy" />
                                ) : (
                                    <span
                                        className="biblioteca__letra"
                                        style={{ "--degrade": degradeDe(posicao) } as CSSProperties}
                                        aria-hidden="true"
                                    >
                                        {letraDe(item.nome || item.link)}
                                    </span>
                                )}
                                <span className="biblioteca__seta" aria-hidden="true">↗</span>
                            </a>
                            {item.nome && <p className="biblioteca__nome">{item.nome}</p>}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}

export default Biblioteca
