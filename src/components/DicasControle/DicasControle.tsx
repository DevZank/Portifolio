import "./DicasControle.css";
import type { TipoControle } from "../../hooks/useControle";

/*
  Barrinha no canto da tela com os botões do controle (aparece só com controle conectado).
  Os nomes e cores dos botões mudam conforme o controle (Xbox ou PlayStation).
*/

const BOTOES: Record<TipoControle, { a: string; b: string; x: string; y: string; lb: string; rb: string }> = {
    xbox:        { a: "A", b: "B", x: "X", y: "Y", lb: "LB", rb: "RB" },
    playstation: { a: "✕", b: "◯", x: "□", y: "△", lb: "L1", rb: "R1" },
};

function DicasControle({ tipo }: { tipo: TipoControle }) {
    const nome = BOTOES[tipo];
    const botao = (letra: string, cor: string) => (
        <b className={`dicas-controle__botao dicas-controle__botao--${tipo}-${cor}`}>{letra}</b>
    );

    return (
        <div className="dicas-controle">
            <span>{botao(nome.a, "a")} Confirmar</span>
            <span>{botao(nome.b, "b")} Voltar</span>
            <span>{botao(nome.x, "x")} Detalhes</span>
            <span>{botao(nome.y, "y")} Perfil</span>
            <span>
                <b className="dicas-controle__botao dicas-controle__botao--ombro">{nome.lb}</b>
                <b className="dicas-controle__botao dicas-controle__botao--ombro">{nome.rb}</b>
                Trocar aba
            </span>
        </div>
    )
}

export default DicasControle
