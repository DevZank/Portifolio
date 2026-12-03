/*
  ÍCONE COM A LETRA (para projetos da Biblioteca sem imagem)
  - A letra é a primeira letra (ou número) do nome do projeto
  - A cor é um degradê que vai mudando pela posição na grade (vizinhos nunca repetem).
    Não precisa cadastrar nada.
*/

// Degradês no clima do PS5 (cor de cima à esquerda → cor de baixo à direita)
const DEGRADES: [string, string][] = [
    ["#4f46e5", "#06b6d4"], // índigo → ciano
    ["#7c3aed", "#ec4899"], // roxo → rosa
    ["#0284c7", "#22c55e"], // azul → verde
    ["#f97316", "#e11d48"], // laranja → vermelho
    ["#0d9488", "#3b82f6"], // verde-água → azul
    ["#9333ea", "#2563eb"], // violeta → azul
    ["#d97706", "#c026d3"], // âmbar → magenta
    ["#059669", "#0e7490"], // esmeralda → petróleo
];

// Primeira letra ou número do nome, em maiúscula (ignora espaços e símbolos)
export function letraDe(nome: string): string {
    const primeira = nome.normalize("NFD").replace(/\p{Diacritic}/gu, "").match(/[a-z0-9]/i);
    return primeira ? primeira[0].toUpperCase() : "?";
}

// Escolhe o degradê pela posição na grade: um depois do outro,
// assim dois vizinhos nunca ficam com a mesma cor
export function degradeDe(posicao: number): string {
    const [de, ate] = DEGRADES[posicao % DEGRADES.length];
    return `linear-gradient(135deg, ${de}, ${ate})`;
}
