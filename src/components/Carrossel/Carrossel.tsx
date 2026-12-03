import "./Carrossel.css";
import type { CSSProperties } from "react";
import Card from "../Card/Card";
import type { Projeto } from "../../tipos";
import { ICONE_BIBLIOTECA } from "../Biblioteca/icone";

type CarrosselProps = {
    projetos: Projeto[]                      // lista que veio da API (ou do exemplo)
    selecionado: number                      // posição do card selecionado
    onSelecionar: (indice: number) => void   // avisa quando outro card é selecionado
}

// As setas/WASD/controle e o som ficam no hook useNavegacao (src/hooks).
// Aqui o carrossel só monta os cards e desliza até o selecionado.
function Carrossel({ projetos, selecionado, onSelecionar }: CarrosselProps) {
    return (
        <div className="carrossel">
            <div className="carrossel-trilha" style={{ "--index": selecionado } as CSSProperties}>
                {projetos.map((projeto, i) => (
                    <Card
                        key={projeto.id}
                        title={projeto.titulo}
                        imageSrc={projeto.imagem}
                        selected={selecionado === i}
                        onFocus={() => onSelecionar(i)}
                    />
                ))}

                {/* Card fixo no fim: Biblioteca (mostra os projetos pequenos) */}
                <Card
                    key="biblioteca"
                    title="Biblioteca"
                    imageSrc={ICONE_BIBLIOTECA}
                    cor="#14172e"
                    icone
                    selected={selecionado === projetos.length}
                    onFocus={() => onSelecionar(projetos.length)}
                />
            </div>
        </div>
    )
}

export default Carrossel
