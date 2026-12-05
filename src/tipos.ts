/*
  ===================== MOLDES DOS DADOS =====================
  Aqui fica o "formato" de cada informação do site.
  A API (ou o banco de dados) precisa devolver os dados neste formato.
  O "?" depois do nome quer dizer que o campo é opcional.
*/

// Uma tecnologia usada no projeto (ícone + nome)
export type Stack = {
    nome: string   // ex.: "React"
    icone: string  // caminho do devicon (ex.: "react/react-original.svg") ou um link completo (https://...)
}

// Um projeto do carrossel
// Pessoa que trabalhou no projeto (a foto vem do GitHub dela)
export type Desenvolvedor = {
    usuario: string   // usuário do GitHub, ex.: "DevZank"
    nome?: string     // nome que aparece embaixo da foto (se vazio, mostra o @usuario)
}

// Captura de tela de um projeto (aparece na grade embaixo de Detalhes)
export type Captura = {
    imagem: string    // link ou arquivo da pasta public, ex.: /capturas/vitra-1.png
    legenda?: string  // texto curto embaixo da imagem (opcional)
}

export type Projeto = {
    id: string              // identificador único (ex.: "portfolio" ou o id do banco)
    titulo: string          // nome no card do carrossel
    imagem: string          // link da imagem do card
    papel: string           // etiqueta do Hero (ex.: "Um Desenvolvedor")
    chamada: string         // título grande do Hero (ex.: "Continue de onde parou")
    horas: number           // horas investidas (aparece no relógio do Hero)
    descricao: string       // texto do bloco "Sobre o projeto"
    stacks: Stack[]         // tecnologias do bloco do meio
    etapas: string[]        // linha do tempo (ex.: ["Ideia", "MVP", "Versão final"])
    etapaAtual: number      // posição da etapa atual na lista (0 = primeira)
    github?: string         // link do repositório (se não tiver, o link não aparece)
    site?: string           // link do projeto no ar (abre no botão "Iniciar")
    fundo?: string          // imagem de fundo quando o card está selecionado
    musica?: string         // música de fundo (mp3) quando o card está selecionado
    capturas?: Captura[] // capturas de tela; sem nenhuma, a seção não aparece
    desenvolvedores?: Desenvolvedor[] // 2 ou mais: aparece o bloco Desenvolvedores em Detalhes
}

// Um item da aba Mídia (rede social, currículo, e-mail...)
export type Rede = {
    id: string
    tipo: string        // etiqueta pequena (ex.: "Rede social", "Contato")
    nome: string        // ex.: "GitHub"
    usuario: string     // ex.: "@seu-usuario"
    descricao: string
    url: string         // link (para e-mail use "mailto:seu@email.com")
    botao: string       // texto do botão (ex.: "Ver perfil")
    icone: string       // link do ícone
    cor: string         // cor de fundo do quadrado (ex.: "#24292f")
}

// Um projeto pequeno da Biblioteca: só imagem + link (o nome é opcional)
export type ItemBiblioteca = {
    id: string
    nome: string     // nome completo, aparece embaixo do ícone
    link: string     // para onde a pessoa vai ao clicar (ex.: GitHub)
    imagem?: string  // opcional: sem imagem, o ícone é a primeira letra do nome
}

// ---------------- CURRÍCULO (aparece ao clicar na foto) ----------------

export type Experiencia = {
    empresa: string
    cargo: string
    periodo: string
    logo?: string         // link da logo da empresa (opcional)
    atividades: string[]  // o que você fez (uma frase por item)
}

export type Formacao = {
    curso: string
    instituicao: string
    periodo: string
    detalhe: string       // ex.: "440h"
}

export type Curso = {
    nome: string
    instituicao: string
    ano: string
}

export type Idioma = {
    idioma: string
    nivel: string
    bandeira: string      // código do país com 2 letras: br, us, es...
}

// Liga/desliga cada seção (false = a seção não aparece)
export type Secoes = {
    sobre: boolean
    experiencia: boolean
    tecnologias: boolean
    formacao: boolean
    cursos: boolean
    idiomas: boolean
}

export type Perfil = {
    nome: string
    titulo: string
    foto: string
    local: string
    sobre: string
    curriculo?: string    // link do PDF (opcional)
    secoes: Secoes
    experiencias: Experiencia[]
    tecnologias: Stack[]
    formacao: Formacao[]
    cursos: Curso[]
    idiomas: Idioma[]
}
