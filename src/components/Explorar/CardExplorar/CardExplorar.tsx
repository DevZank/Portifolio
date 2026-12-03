import "./CardExplorar.css";

function CardExplorar() {
    return (
        <div className="card-explorar__container">
            <div className="card-explorar" tabIndex={0} data-linha={4}>
                <img src="https://media.tenor.com/uzCw1a_IdXgAAAAM/cat-ai.gif"/>
            </div>
            <span className="card-explorar__title">Title</span>
        </div>
    )
}

export default CardExplorar