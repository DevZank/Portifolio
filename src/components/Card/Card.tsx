import "./Card.css"

type CardProps = {
    title: string
    imageSrc: string
    selected: boolean
    onFocus?: () => void   // avisa o Carrossel quando este card é selecionado
    cor?: string           // cor de fundo (opcional, usada na aba Mídia)
    icone?: boolean        // true = a imagem é um ícone (centralizado, sem cortar)
}

function Card({ title, imageSrc, selected = false, onFocus, cor, icone = false }: CardProps) {
    return (
        <div className={`card ${selected ? "selected" : ""} ${icone ? "card--icone" : ""}`} tabIndex={0} data-linha={1} onFocus={onFocus} style={cor ? { backgroundColor: cor } : undefined}>
            <span>{title}</span>
            <img src={imageSrc} />
        </div>
    )
}

export default Card