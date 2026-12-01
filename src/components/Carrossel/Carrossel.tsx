import "./Carrossel.css";
import { useState, useEffect } from "react";
import type { CSSProperties } from "react";
import Card from "../Card/Card";

function Carrossel() {
    const [selectedIndex, setSelectedIndex] = useState(0);

    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "ArrowRight") {
                // vai para o próximo.
                setSelectedIndex((atual) => (atual + 1) % 10);
            } else if (event.key === "ArrowLeft") {
                // vai para o anterior.
                setSelectedIndex((atual) => (atual - 1 + 10) % 10);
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
                <Card title="Card 0" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 0} />
                <Card title="Card 1" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 1} />
                <Card title="Card 2" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 2} />
                <Card title="Card 3" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 3} />
                <Card title="Card 4" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 4} />
                <Card title="Card 5" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 5} />
                <Card title="Card 6" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 6} />
                <Card title="Card 7" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 7} />
                <Card title="Card 8" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 8} />
                <Card title="Card 9" imageSrc="https://i.ytimg.com/c_exp/UgxdJ_o0mXin3THMhPh4AaABAg/IMZjSAIysFMWM_webp_animated_original_aspect_ratio.webp?sqp=CIvcvNgGGOCoAQ==&rs=AOn4CLCqiD2b_6zDEdvuGzNvgGJEqe_2fw" selected={selectedIndex === 9} />
            </div>
        </div>
    )
}

export default Carrossel