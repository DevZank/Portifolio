import "./Estado.css";

// Mostrado enquanto os dados estão chegando da API
export function Carregando() {
    return (
        <div className="estado">
            <div className="estado__girando" aria-hidden="true" />
            <p>Carregando...</p>
        </div>
    )
}

type ErroProps = {
    mensagem: string
    onTentarDeNovo: () => void
    linha?: number   // em qual "linha" da navegação o botão fica (padrão: 1)
}

// Mostrado quando a API falha
export function ErroAoCarregar({ mensagem, onTentarDeNovo, linha = 1 }: ErroProps) {
    return (
        <div className="estado">
            <p className="estado__titulo">Não foi possível carregar</p>
            <p className="estado__detalhe">{mensagem}</p>
            {/* data-linha: dá para chegar no botão pelas setas/controle */}
            <button className="estado__botao" data-linha={linha} onClick={onTentarDeNovo}>
                Tentar de novo
            </button>
        </div>
    )
}

// Mostrado quando a API responde, mas a lista vem vazia
export function Vazio({ texto }: { texto: string }) {
    return (
        <div className="estado">
            <p className="estado__detalhe">{texto}</p>
        </div>
    )
}
