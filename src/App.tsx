import { useEffect, useRef, useState } from "react"
import { vigiarAtualizacoes } from "./servicos/api"
import type { CSSProperties } from "react"
import { AmbienteContexto, FUNDO_PADRAO } from "./ambiente/ambiente"
import type { Ambiente } from "./ambiente/ambiente"
import Fundo from "./ambiente/Fundo"
import { useMusica } from "./ambiente/useMusica"

// Volume inicial da música (30%): dá para ouvir, sem incomodar
const VOLUME_PADRAO = 0.3
import Header from "./components/Header/Header"
import type { Aba } from "./components/Header/Header"
import Projetos from "./components/Projetos/Projetos"
import Midia from "./components/Midia/Midia"
import Curriculo from "./components/Curriculo/Curriculo"
import { useNavegacao } from "./hooks/useNavegacao"
import { useControle } from "./hooks/useControle"
import { descerParaDetalhes, estaRolada, focarDepoisDeTrocar, subirAoTopo } from "./hooks/atalhos"
import DicasControle from "./components/DicasControle/DicasControle"
import BoasVindas from "./components/BoasVindas/BoasVindas"
import { IconeSomAlto, IconeSomBaixo, IconeSomMudo } from "./icones/Icones"

function App() {
  // Liga a navegação por setas/WASD com som em todo o site
  useNavegacao()

  // Fica de olho no backend: mudou algo no painel, o site se atualiza sozinho
  useEffect(() => vigiarAtualizacoes(), [])

  // Qual aba está aberta: "projetos" (começa nela), "midia" ou "curriculo"
  const [aba, setAba] = useState<Aba>("projetos")

  // Histórico das abas visitadas (para o "voltar", igual ao do navegador)
  const historico = useRef<Aba[]>([])

  function trocarAba(nova: Aba) {
    if (nova === aba) return
    historico.current.push(aba)
    if (historico.current.length > 20) historico.current.shift() // não precisa lembrar de tudo
    setAba(nova)
  }

  // Volta para a aba anterior. Devolve false se não tem para onde voltar.
  function voltarAba(): boolean {
    const anterior = historico.current.pop()
    if (anterior) {
      setAba(anterior)
      return true
    }
    if (aba === "curriculo") {   // abriu direto no currículo: volta para Projetos
      setAba("projetos")
      return true
    }
    return false
  }

  // Liga o controle de videogame (devolve o tipo do controle, ou null sem controle)
  const controle = useControle({
    // B: voltar uma etapa
    voltar() {
      if (aba !== "curriculo" && estaRolada()) return subirAoTopo() // 1º: sobe para o topo
      if (voltarAba()) return focarDepoisDeTrocar()                  // 2º: aba anterior
      subirAoTopo()                                                  // sem histórico: fica no topo
    },
    // Y: perfil
    abrirPerfil() {
      if (aba === "curriculo") return
      trocarAba("curriculo")
      focarDepoisDeTrocar()
    },
    // X: Detalhes / Capturas (só na aba Projetos)
    irParaDetalhes() {
      if (aba === "projetos") descerParaDetalhes()
    },
  })

  // Fundo e música do card selecionado (a aba Projetos é quem muda)
  const [ambiente, setAmbiente] = useState<Ambiente>({})

  // Volume da música (0 a 1). Começa em 30% e lembra a escolha da pessoa
  const [volume, setVolume] = useState(() => {
    try {
      const salvo = Number(localStorage.getItem("portfolio_volume"))
      if (localStorage.getItem("portfolio_volume") !== null && salvo >= 0 && salvo <= 1) return salvo
    } catch { /* sem localStorage: usa o padrão */ }
    return VOLUME_PADRAO
  })
  const volumeAntesDoMudo = useRef(VOLUME_PADRAO)

  function mudarVolume(novo: number) {
    setVolume(novo)
    try { localStorage.setItem("portfolio_volume", String(novo)) } catch { /* sem localStorage: tudo bem */ }
  }
  // botão do alto-falante: muta, ou volta para o volume de antes
  function alternarMudo() {
    if (volume > 0) {
      volumeAntesDoMudo.current = volume
      mudarVolume(0)
    } else {
      mudarVolume(volumeAntesDoMudo.current || VOLUME_PADRAO)
    }
  }
  useMusica(ambiente.musica, volume)
  const IconeVolume = volume === 0 ? IconeSomMudo : volume < 0.5 ? IconeSomBaixo : IconeSomAlto

  return (
    <AmbienteContexto.Provider value={setAmbiente}>
    <main>
      <Header aba={aba} onTrocarAba={trocarAba} controle={controle} />

      {/* key={aba}: quando troca de aba, o conteúdo entra de novo com animação */}
      <div className="aba" key={aba}>
        {aba === "projetos" && <Projetos />}
        {aba === "midia" && <Midia />}
        {aba === "curriculo" && <Curriculo onVoltar={() => { voltarAba(); focarDepoisDeTrocar() }} />}
      </div>
      {/* Guia para quem nunca viu um PS5: só na primeira visita */}
      <BoasVindas />

      {/* Dicas dos botões: só aparecem com controle conectado */}
      {controle && <DicasControle tipo={controle} />}

      {/* Controle de volume (barra vertical em cima do alto-falante): só aparece quando o card selecionado tem música */}
      {ambiente.musica && (
        <div className="controle-volume">
          <button
            className="controle-volume__botao"
            onClick={alternarMudo}
            aria-label={volume === 0 ? "Ligar música" : "Desligar música"}
            title={volume === 0 ? "Ligar música" : "Desligar música"}
          >
            <IconeVolume tamanho={20} />
          </button>
          <input
            className="controle-volume__barra"
            type="range"
            min={0}
            max={100}
            step={1}
            value={Math.round(volume * 100)}
            onChange={(e) => mudarVolume(Number(e.target.value) / 100)}
            aria-label="Volume da música"
            title={`Volume: ${Math.round(volume * 100)}%`}
            style={{ "--nivel": `${volume * 100}%` } as CSSProperties}
          />
        </div>
      )}

      {/* Fundo: troca suavemente de acordo com o card selecionado */}
      <Fundo imagem={ambiente.fundo ?? FUNDO_PADRAO} />
    </main>
    </AmbienteContexto.Provider>
  )
}

export default App
