import "./Header.css";
import { useState, useEffect } from "react";

function Header() {
    const [now, setNow] = useState(new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }));
    useEffect(() => {
        const id = setInterval(() => {
            setNow(new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }));
        }, 1000);

        return () => clearInterval(id);
    }, []);

    return (
        <header className="header">
            <div className="header__buttons">
                <button className="header__button header__selected-button">Projetos</button>
                <button className="header__button">Mídia</button>
            </div>
            <nav> 
                <div className="header__nav-buttons">
                    <button className="header__nav-button"><img src="./public/document.png" alt="" /></button>
                    <button className="header__nav-button"><img src="./public/config.png" alt="" /></button>
                    <button className="header__nav-button"><img src="./public/user.png" alt="" /></button>
                </div>

                <span className="header__time">{now}</span>
            </nav>
        </header>
    )
}

export default Header;