import type { ItemBiblioteca, Perfil, Projeto, Rede } from "../tipos";

/*
  ===================== DADOS DE EXEMPLO =====================
  Enquanto você não tiver uma API, o site usa estes dados.
  Pode editar à vontade: adicionar projetos, trocar textos, imagens...
  Quando a API estiver pronta, configure o endereço dela no arquivo .env
  (veja o .env.example) e estes dados deixam de ser usados.
*/

const IMAGEM_EXEMPLO = "https://media.tenor.com/uzCw1a_IdXgAAAAM/cat-ai.gif";

export const projetosExemplo: Projeto[] = [
    {
        id: "portfolio",
        titulo: "Portifólio",
        imagem: IMAGEM_EXEMPLO,
        papel: "Um Desenvolvedor",
        chamada: "Continue de onde parou",
        horas: 145,
        descricao:
            "Meu portfólio com a cara da tela inicial do PS5. Cada card do carrossel é um projeto, " +
            "e dá para navegar pelas setas, pelo WASD, pelo controle ou clicando, com som a cada movimento.",
        stacks: [
            { nome: "React", icone: "react/react-original.svg" },
            { nome: "TypeScript", icone: "typescript/typescript-original.svg" },
            { nome: "Vite", icone: "vitejs/vitejs-original.svg" },
            { nome: "CSS", icone: "css3/css3-original.svg" },
            { nome: "Docker", icone: "docker/docker-original.svg" },
            { nome: "Nginx", icone: "nginx/nginx-original.svg" },
        ],
        etapas: ["Ideia", "MVP", "Versão final"],
        etapaAtual: 1,
        github: "#", // troque pelo link do repositório
        fundo: "/fundos/portifolio.jpg",
    },
    {
        id: "exemplo-2",
        titulo: "Projeto Exemplo 2",
        imagem: IMAGEM_EXEMPLO,
        papel: "Um Desenvolvedor",
        chamada: "Projeto Exemplo 2",
        horas: 40,
        descricao: "Texto de exemplo. Troque pela descrição de outro projeto seu.",
        stacks: [
            { nome: "Python", icone: "python/python-original.svg" },
            { nome: "PostgreSQL", icone: "postgresql/postgresql-original.svg" },
        ],
        etapas: ["Ideia", "MVP", "Versão final"],
        etapaAtual: 2,
        github: "#",
        site: "#",
    },
    {
        id: "exemplo-3",
        titulo: "Projeto Exemplo 3",
        imagem: IMAGEM_EXEMPLO,
        papel: "Um Desenvolvedor",
        chamada: "Projeto Exemplo 3",
        horas: 12,
        descricao: "Outro texto de exemplo, para você ver os detalhes mudando ao trocar de projeto.",
        stacks: [{ nome: "JavaScript", icone: "javascript/javascript-original.svg" }],
        etapas: ["Ideia", "Protótipo", "MVP", "Versão final"],
        etapaAtual: 0,
    },
];

export const redesExemplo: Rede[] = [
    {
        id: "github",
        tipo: "Rede social",
        nome: "GitHub",
        usuario: "@DevZank",
        descricao: "Onde ficam todos os meus projetos e o código de cada um.",
        url: "https://github.com/DevZank",
        botao: "Ver perfil",
        icone: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
        cor: "#24292f",
    },
    {
        id: "linkedin",
        tipo: "Rede social",
        nome: "LinkedIn",
        usuario: "Isaac Martins",
        descricao: "Minha trajetória profissional, experiências e contato.",
        url: "https://www.linkedin.com/in/isaacmjsilva/",
        botao: "Conectar",
        icone: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-plain.svg",
        cor: "#0a66c2",
    },
    {
        id: "cv",
        tipo: "Currículo",
        nome: "CV",
        usuario: "Currículo em PDF",
        descricao: "Minha formação, experiências e habilidades, tudo em um só lugar.",
        url: "https://drive.google.com/file/d/18x_XVgqzzjvTBMeGG_nnOa4ZEP3zS4zd/view?usp=sharing",
        botao: "Ver currículo",
        icone: "/document.png",
        cor: "#5b4fcf",
    },
    {
        id: "gmail",
        tipo: "Contato",
        nome: "Gmail",
        usuario: "isaacmartinsj.silva@gmail.com",
        descricao: "Quer conversar sobre um projeto ou uma vaga? Me manda um e-mail.",
        url: "mailto:isaacmartinsj.silva@gmail.com",
        botao: "Enviar e-mail",
        icone: "https://cdn.simpleicons.org/gmail/white",
        cor: "#ea4335",
    },
];

// Projetos pequenos da Biblioteca (só imagem + link)
export const bibliotecaExemplo: ItemBiblioteca[] = [
    { id: "mini-1", nome: "Calculadora", link: "https://github.com/DevZank" },
    { id: "mini-2", nome: "Lista de Tarefas", link: "https://github.com/DevZank" },
    { id: "mini-3", nome: "Jogo da Velha", link: "https://github.com/DevZank" },
    { id: "mini-4", nome: "Previsão do Tempo", link: "https://github.com/DevZank" },
];

// Currículo (aparece ao clicar na foto)
export const perfilExemplo: Perfil = {
    nome: "Isaac Martins de Jesus Silva",
    titulo: "Produto, Dados e Tecnologia",
    foto: "/user.jpeg",
    local: "Embu das Artes, SP",
    sobre: "Profissional de Produto e Tecnologia, com experiência prática em análise de dados, acompanhamento de KPIs, relatórios e rotinas ágeis. Estudo Análise e Desenvolvimento de Sistemas e trabalho na ponte entre produto, dados e tecnologia, do backlog e das histórias Scrum até QA e automações com n8n. Gosto de criar aplicações web, mobile e backend.",
    curriculo: "https://drive.google.com/file/d/18x_XVgqzzjvTBMeGG_nnOa4ZEP3zS4zd/view?usp=sharing",
    secoes: {
        sobre: true,
        experiencia: true,
        tecnologias: true,
        formacao: true,
        cursos: true,
        idiomas: true,
    },
    experiencias: [
        {
            empresa: "Itaú Unibanco",
            cargo: "Estagiário de Produtos",
            periodo: "Set 2024 – Set 2026",
            logo: "https://cdn.jsdelivr.net/gh/Tgentil/Bancos-em-SVG@main/Ita%C3%BA%20Unibanco%20S.A/itau.svg",
            atividades: [
                "Análise de dados e KPIs para acompanhar produtos e apoiar a tomada de decisão.",
                "Elaboração de relatórios de sprints e acompanhamento da evolução das entregas.",
                "Apoio à gestão de backlog e criação de histórias com a metodologia Scrum.",
                "Construção e atualização de materiais corporativos e suporte às rotinas de produto.",
                "Atuação com QA e automações utilizando n8n.",
            ],
        },
    ],
    tecnologias: [
        {
            nome: "Python",
            icone: "python/python-original.svg",
        },
        {
            nome: "Go",
            icone: "go/go-original.svg",
        },
        {
            nome: "Java",
            icone: "java/java-original.svg",
        },
        {
            nome: "JavaScript",
            icone: "javascript/javascript-original.svg",
        },
        {
            nome: "TypeScript",
            icone: "typescript/typescript-original.svg",
        },
        {
            nome: "React",
            icone: "react/react-original.svg",
        },
        {
            nome: "PostgreSQL",
            icone: "postgresql/postgresql-original.svg",
        },
        {
            nome: "HTML",
            icone: "html5/html5-original.svg",
        },
        {
            nome: "CSS",
            icone: "css3/css3-original.svg",
        },
        {
            nome: "Git",
            icone: "git/git-original.svg",
        },
        {
            nome: "Figma",
            icone: "figma/figma-original.svg",
        },
        {
            nome: "n8n",
            icone: "https://cdn.simpleicons.org/n8n",
        },
    ],
    formacao: [
        {
            curso: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
            instituicao: "Centro Universitário Adventista de São Paulo",
            periodo: "Conclusão prevista: 2027",
            detalhe: "",
        },
        {
            curso: "PROPROFISSÃO — Programação e Desenvolvimento Web Full-Stack",
            instituicao: "Instituto PROA / Senac",
            periodo: "Fev 2024 – Jul 2024",
            detalhe: "440h",
        },
        {
            curso: "Técnico em Desenvolvimento de Sistemas",
            instituicao: "ETEC de Embu",
            periodo: "2023",
            detalhe: "1200h",
        },
    ],
    cursos: [
        {
            nome: "Foundations: Data, Data, Everywhere",
            instituicao: "Google",
            ano: "2026",
        },
        {
            nome: "Practitioner – D&A Foundation",
            instituicao: "Itaú Unibanco",
            ano: "2025",
        },
        {
            nome: "Aprenda JAVA em 7 Dias com Projetos Reais",
            instituicao: "Udemy",
            ano: "2026",
        },
        {
            nome: "Introdução a LLMs",
            instituicao: "Udemy",
            ano: "2026",
        },
        {
            nome: "MySQL – Como Modelar um Banco de Controle de Séries Assistidas",
            instituicao: "DIO",
            ano: "2024",
        },
        {
            nome: "Princípios do Git e GitHub",
            instituicao: "DIO",
            ano: "2024",
        },
    ],
    idiomas: [
        {
            idioma: "Português",
            nivel: "Nativo",
            bandeira: "br",
        },
        {
            idioma: "Inglês",
            nivel: "Básico",
            bandeira: "us",
        },
    ],
};
