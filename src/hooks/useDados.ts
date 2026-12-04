import { useEffect, useState } from "react";
import { EVENTO_DADOS_ATUALIZADOS } from "../servicos/api";

/*
  Hook que busca dados e avisa o componente em que pé está:
  - carregando: true enquanto espera a resposta
  - erro: a mensagem, se deu problema
  - dados: o que chegou
  - recarregar(): tenta buscar de novo (usado no botão "Tentar de novo")
  Quando os dados mudam no painel, busca de novo sozinho, sem mostrar "carregando"
  (a tela continua com os dados antigos até os novos chegarem).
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

    // Os dados mudaram no painel: busca de novo em silêncio
    useEffect(() => {
        const buscarDeNovo = () => setTentativa((t) => t + 1);
        window.addEventListener(EVENTO_DADOS_ATUALIZADOS, buscarDeNovo);
        return () => window.removeEventListener(EVENTO_DADOS_ATUALIZADOS, buscarDeNovo);
    }, []);

    function recarregar() {
        setCarregando(true);
        setErro(null);
        setTentativa((t) => t + 1);
    }

    return { dados, carregando, erro, recarregar };
}
