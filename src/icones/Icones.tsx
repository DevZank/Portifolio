import type { ReactNode } from "react";

/*
  ÍCONES DO SITE
  Desenhados em SVG aqui mesmo (estilo de traço fino, igual ao da biblioteca Lucide),
  para todos terem o mesmo traço e a mesma cor do texto (currentColor).
  Uso: <IconeProjetos />  ou  <IconeProjetos tamanho={24} />
*/

type PropsIcone = {
    tamanho?: number
    className?: string
}

function Icone({ tamanho = 20, className, children }: PropsIcone & { children: ReactNode }) {
    return (
        <svg
            width={tamanho}
            height={tamanho}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            {children}
        </svg>
    );
}

// grade de cards (projetos)
export const IconeProjetos = (p: PropsIcone) => (
    <Icone {...p}>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </Icone>
);

// rolar para baixo
export const IconeRolar = (p: PropsIcone) => (
    <Icone {...p}>
        <path d="M7 6l5 5 5-5" />
        <path d="M7 13l5 5 5-5" />
    </Icone>
);

// pessoa (perfil)
export const IconePerfil = (p: PropsIcone) => (
    <Icone {...p}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
    </Icone>
);

// envelope (contato)
export const IconeContato = (p: PropsIcone) => (
    <Icone {...p}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
    </Icone>
);

// mouse
export const IconeMouse = (p: PropsIcone) => (
    <Icone {...p}>
        <rect x="6" y="3" width="12" height="18" rx="6" />
        <path d="M12 7v4" />
    </Icone>
);

// setas do teclado (← →)
export const IconeSetas = (p: PropsIcone) => (
    <Icone {...p}>
        <path d="M9 7l-5 5 5 5" />
        <path d="M15 7l5 5-5 5" />
    </Icone>
);

// controle de videogame
export const IconeControle = (p: PropsIcone) => (
    <Icone {...p}>
        <path d="M6 11h4M8 9v4" />
        <path d="M15 12h.01M18 10h.01" />
        <path d="M17.3 5H6.7a4 4 0 0 0-3.97 3.5l-.7 5.6A3 3 0 0 0 5 17.5c1 0 1.8-.5 2.3-1.3L8.5 14h7l1.2 2.2c.5.8 1.3 1.3 2.3 1.3a3 3 0 0 0 2.97-3.4l-.7-5.6A4 4 0 0 0 17.3 5z" />
    </Icone>
);

// X (fechar)
export const IconeFechar = (p: PropsIcone) => (
    <Icone {...p}>
        <path d="M18 6L6 18M6 6l12 12" />
    </Icone>
);

// alto-falante: mudo, baixo e alto
export const IconeSomMudo = (p: PropsIcone) => (
    <Icone {...p}>
        <path d="M11 5L6 9H3v6h3l5 4z" />
        <path d="M22 9l-6 6M16 9l6 6" />
    </Icone>
);

export const IconeSomBaixo = (p: PropsIcone) => (
    <Icone {...p}>
        <path d="M11 5L6 9H3v6h3l5 4z" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
    </Icone>
);

export const IconeSomAlto = (p: PropsIcone) => (
    <Icone {...p}>
        <path d="M11 5L6 9H3v6h3l5 4z" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
        <path d="M19 5a10 10 0 0 1 0 14" />
    </Icone>
);

// setas para os lados (anterior / próxima)
export const IconeAnterior = (p: PropsIcone) => (
    <Icone {...p}>
        <path d="M15 18l-6-6 6-6" />
    </Icone>
);

export const IconeProxima = (p: PropsIcone) => (
    <Icone {...p}>
        <path d="M9 18l6-6-6-6" />
    </Icone>
);

// lupa com + (ampliar)
export const IconeAmpliar = (p: PropsIcone) => (
    <Icone {...p}>
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
    </Icone>
);
