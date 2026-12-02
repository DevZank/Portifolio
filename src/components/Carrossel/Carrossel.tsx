import "./Carrossel.css";
import { useState, useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import Card from "../Card/Card";

function Carrossel() {
    const [selectedIndex, setSelectedIndex] = useState(0);

    const somRef = useRef(new Audio("./public/sound1.mp3"));

    useEffect(() => {
        function playSound() {
            const som = somRef.current;
            som.currentTime = 0;
            som.volume = 1;
            som.play().catch(() => {})
        }
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "ArrowRight") {
                // vai para o próximo.
                playSound();
                setSelectedIndex((atual) => (atual + 1) % 11);
            } else if (event.key === "ArrowLeft") {
                // vai para o anterior.
                playSound();
                setSelectedIndex((atual) => (atual - 1 + 11) % 11);
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        }
    }, [])

    return (
        <div className="carrossel">
            <div className="carrossel-trilha" style={{ "--index": selectedIndex } as CSSProperties}>
                <Card title="Portifólio" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 0} />
                <Card title="Card 1" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 1} />
                <Card title="Card 2" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 2} />
                <Card title="Card 3" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 3} />
                <Card title="Card 4" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 4} />
                <Card title="Card 5" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 5} />
                <Card title="Card 6" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 6} />
                <Card title="Card 7" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 7} />
                <Card title="Card 8" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 8} />
                <Card title="Card 9" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 9} />
                <Card title="Card 10" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 10} />
            </div>
        </div>
    )
}

export default Carrossel