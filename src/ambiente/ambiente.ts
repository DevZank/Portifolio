import { createContext, useContext } from "react";

/*
  AMBIENTE = o fundo e a música do momento (igual ao PS5: cada jogo tem os seus)
  Quem decide é a aba Projetos: ao selecionar um card, ela avisa por aqui.
  Sem nada definido, fica o fundo padrão e nenhuma música.
*/
export type Ambiente = {
    fundo?: string    // imagem de fundo
    musica?: string   // mp3 que toca em loop
}

export const FUNDO_PADRAO = "/background.jpg";

// Função para mudar o ambiente (o App é quem guarda o valor)
export const AmbienteContexto = createContext<(ambiente: Ambiente) => void>(() => {});

export function useDefinirAmbiente() {
    return useContext(AmbienteContexto);
}
