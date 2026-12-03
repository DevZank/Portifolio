import { useEffect, useState } from "react";

/*
  Hook que busca dados e avisa o componente em que pé está:
  - carregando: true enquanto espera a resposta
  - erro: a mensagem, se deu problema
  - dados: o que chegou
  - recarregar(): tenta buscar de novo (usado no botão "Tentar de novo")
*/
export function useDados<T>(buscar: () => Promise<T>) {
    const [dados, setDados] = useState<T | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);
    const [tentativa, setTentativa] = useState(0);

    useEffect(() => {
        let cancelado = false; // se o componente sair da tela antes da resposta, ignora

        buscar()
            .then((resultado) => {
                if (cancelado) return;
                setDados(resultado);
                setErro(null);
            })
            .catch((e: unknown) => {
                if (cancelado) return;
                setErro(e instanceof Error ? e.message : "Erro desconhecido");
            })
            .finally(() => {
                if (!cancelado) setCarregando(false);
            });

        return () => {
            cancelado = true;
        };
    }, [buscar, tentativa]);

    function recarregar() {
        setCarregando(true);
        setErro(null);
        setTentativa((t) => t + 1);
    }

    return { dados, carregando, erro, recarregar };
}
