import "./Card.css"

type CardProps = {
    title: string
    imageSrc: string
    selected: boolean
}

function Card({ title, imageSrc, selected = false }: CardProps) {
    return (
        <div className={`card ${selected ? "selected" : ""}`}>
            <span>{title}</span>
            <img src={imageSrc} />
        </div>
    )
}

export default Card