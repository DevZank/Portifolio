import { useEffect, useState } from "react";
import { useDefinirAmbiente } from "../../ambiente/ambiente";
import Carrossel from "../Carrossel/Carrossel";
import Hero from "../Hero/Hero";
import Explorar from "../Explorar/Explorar";
import Capturas from "../Capturas/Capturas";
import Biblioteca from "../Biblioteca/Biblioteca";
import { Carregando, ErroAoCarregar, Vazio } from "../Estado/Estado";
import { useDados } from "../../hooks/useDados";
import { buscarProjetos } from "../../servicos/api";

/*
  Aba "Projetos": busca a lista de projetos e distribui para os componentes.
  Quando você escolhe um card no Carrossel, o Hero e os Detalhes
  passam a mostrar os dados daquele projeto.
  O último card é a Biblioteca: quando ele está selecionado,
  aparece a grade de projetos pequenos no lugar do Hero e dos Detalhes.
*/
function Projetos() {
    const { dados: projetos, carregando, erro, recarregar } = useDados(buscarProjetos);
    const [selecionado, setSelecionado] = useState(0);
    const definirAmbiente = useDefinirAmbiente();

    // Fundo e música do card selecionado (na Biblioteca, volta ao padrão)
    const cardAtual = projetos && selecionado < projetos.length ? projetos[selecionado] : undefined;
    const fundo = cardAtual?.fundo;
    const musica = cardAtual?.musica;
    useEffect(() => {
        definirAmbiente({ fundo, musica });
    }, [definirAmbiente, fundo, musica]);

    // saindo da aba Projetos: volta ao fundo padrão, sem música
    useEffect(() => () => definirAmbiente({}), [definirAmbiente]);

    if (carregando) return <Carregando />;
    if (erro || !projetos) return <ErroAoCarregar mensagem={erro ?? ""} onTentarDeNovo={recarregar} />;
    if (projetos.length === 0) return <Vazio texto="Nenhum projeto cadastrado ainda." />;

    // A Biblioteca fica logo depois do último projeto
    const naBiblioteca = selecionado === projetos.length;
    const projeto = projetos[selecionado] ?? projetos[0];

    return (
        <>
            <Carrossel projetos={projetos} selecionado={selecionado} onSelecionar={setSelecionado} />

            {/* key: ao trocar de card, o conteúdo de baixo entra com animação */}
            {naBiblioteca ? (
                <div className="aba" key="biblioteca">
                    <Biblioteca />
                </div>
            ) : (
                <div className="aba" key={projeto.id}>
                    <Hero projeto={projeto} />
                    <Explorar projeto={projeto} />
                    {/* só aparece se o projeto tiver capturas cadastradas */}
                    <Capturas capturas={projeto.capturas ?? []} titulo={projeto.titulo} />
                </div>
            )}
        </>
    )
}

export default Projetos
