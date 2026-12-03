import { useEffect, useState } from "react";

/*
  FUNDO COM TRANSIÇÃO
  Quando a imagem muda, a nova aparece por cima da antiga, bem devagar
  (some uma, aparece a outra), com um leve zoom, como no PS5.
  A imagem nova só começa a aparecer depois de carregada, então nunca pisca.
*/

type Camada = {
    id: number
    src: string
    visivel: boolean
}

let proximoId = 1;

function Fundo({ imagem }: { imagem: string }) {
    const [camadas, setCamadas] = useState<Camada[]>([{ id: 0, src: imagem, visivel: true }]);
    useEffect(() => {
        // Obs.: em desenvolvimento o React roda este efeito 2 vezes de propósito
        // (StrictMode). Por isso não "anotamos" a imagem antes de carregar:
        // a conferência é feita só no fim, olhando a camada de cima.
        let cancelado = false;

        // carrega a imagem antes de mostrar
        const carregando = new Image();
        carregando.onload = carregando.onerror = () => {
            if (cancelado) return;
            const id = proximoId++;
            setCamadas((atuais) => {
                // já é essa a imagem de cima? então não faz nada
                if (atuais[atuais.length - 1]?.src === imagem) return atuais;
                // mantém só a camada de cima atual + a nova (troca rápida não acumula)
                return [...atuais.slice(-1), { id, src: imagem, visivel: false }];
            });
            // espera o navegador desenhar a camada invisível e então a "acende"
            requestAnimationFrame(() =>
                requestAnimationFrame(() =>
                    setCamadas((atuais) => atuais.map((c) => (c.id === id ? { ...c, visivel: true } : c)))
                )
            );
        };
        carregando.src = imagem;

        return () => {
            cancelado = true;
        };
    }, [imagem]);

    // quando a camada nova terminou de aparecer, apaga as de baixo
    function aoTerminar(id: number, propriedade: string) {
        if (propriedade !== "opacity") return;
        setCamadas((atuais) => {
            const posicao = atuais.findIndex((c) => c.id === id);
            return posicao > 0 ? atuais.slice(posicao) : atuais;
        });
    }

    return (
        <div className="background">
            {camadas.map((camada) => (
                <img
                    key={camada.id}
                    src={camada.src}
                    alt=""
                    className={`fundo__camada ${camada.visivel ? "fundo__camada--visivel" : ""}`}
                    onTransitionEnd={(e: { propertyName: string }) => aoTerminar(camada.id, e.propertyName)}
                />
            ))}
        </div>
    )
}

export default Fundo
