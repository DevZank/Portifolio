import "./Hero.css";

function Hero() {
    return (
        <div className="hero">
            <div className="hero__content">
                <div className="hero__content__text">
                    <span className="hero__content__text__role">Um Desenvolvedor</span>

                    <div className="hero__content__text__title">
                        <h1>Continue de onde parou</h1>
                        <p>Etapa atual: MVP</p>
                    </div>

                    <a className="hero__content__text__link" href="#">Exibir detalhes da etapa</a>
                </div>

                <div className="hero__content__buttons">
                    <button className="hero__content__buttons__button">Iniciar</button>
                    <button className="">...</button>
                </div>
            </div>
            <div className="hero__time">
                <div><img src="/clock.png"/> <span>145h</span></div>
            </div>
        </div>
    )
}

export default Hero