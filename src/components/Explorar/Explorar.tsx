import "./Explorar.css";
import CardExplorar from "./CardExplorar/CardExplorar";

function Explorar() {
    return (
        <div className="explorar">
            <h2>Detalhes</h2>

            <div className="explorar__cards">
                <CardExplorar />
                <CardExplorar />
                <CardExplorar />
                <CardExplorar />
                <CardExplorar />
                <CardExplorar />
                <CardExplorar />
            </div>
        </div>
    )
}

export default Explorar