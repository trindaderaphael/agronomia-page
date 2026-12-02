const { useState, useEffect, useRef } = React;
const html = htm.bind(React.createElement);

const PROFILE = {
  name: "Raphael Trindade",
  course: "Graduando em Agronomia",
  university: "UniGoiás • Goiânia, GO",
  location: "Goianira, Goiás",
  experienceYears: "~4 anos",
  heroBadge: "Agronomia • UniGoiás • Goiânia, GO",
  headlineStart: "Prática de campo e",
  headlineHighlight: "formação em agronomia.",
  lead:
    "Estudante de Agronomia na UniGoiás com quase 4 anos de atuação prática em hortaliças, do preparo do solo à colheita.",
  portrait: "img/perfil.jpg",
  aboutPhoto: "img/colheita-entardecer.jpg",
  aboutPhotoCaption: "Colheita de repolho no final da tarde na área de produção.",
  aboutParagraphs: [
    "Comecei no campo há quase 4 anos trabalhando com meu pai na produção de hortaliças. Na rotina da fazenda, aprendi na prática o manejo do Latossolo Vermelho, o preparo mecanizado do solo, o controle da irrigação e o acompanhamento fitossanitário de cada cultura.",
    "Indo para o 3º período de Agronomia na UniGoiás, em Goiânia, busco aplicar a base técnica da graduação diretamente no manejo diário, com foco em eficiência produtiva, sanidade vegetal e bom uso dos recursos no campo."
  ],
  highlights: [
    { label: "UniGoiás • Goiânia", tone: "pill-green" },
    { label: "~4 anos de campo", tone: "pill-sun" },
    { label: "Latossolo Vermelho", tone: "pill-earth" },
    { label: "Hortaliças e Irrigação", tone: "pill-sky" }
  ],
  stats: [
    { value: "~4 anos", label: "Experiência no campo" },
    { value: "3º período", label: "Agronomia • UniGoiás" },
    { value: "Hortaliças", label: "Do solo à colheita" }
  ],
  areas: [
    {
      tag: "Mecanização",
      title: "Preparo de Solo",
      description:
        "Operação de trator com grade aradora e niveladora para descompactação do Latossolo Vermelho, incorporação de restos culturais e preparo do leito de plantio.",
      image: "img/trator-preparo.jpg"
    },
    {
      tag: "Propagação",
      title: "Produção de Mudas",
      description:
        "Manejo de mudas em bandejas desde a emergência até o transplante, controlando irrigação, sanidade e uniformidade para garantir bom pegamento no campo.",
      image: "img/mudas-por-do-sol.jpg"
    },
    {
      tag: "Irrigação",
      title: "Manejo Hídrico",
      description:
        "Montagem e operação de irrigação localizada por gotejamento em hortaliças, ajustando pressão e lâmina de água conforme a fase de desenvolvimento da cultura.",
      image: "img/irrigacao-gotejamento.jpg"
    },
    {
      tag: "Colheita",
      title: "Condução e Pós-colheita",
      description:
        "Acompanhamento do ciclo produtivo até o ponto ideal de maturação comercial, com colheita manual, classificação por padrão e acondicionamento em caixas.",
      image: "img/plantacao-repolho.jpg"
    }
  ],
  skills: [
    "Hortaliças",
    "Preparo convencional do solo",
    "Operação de trator e implementos",
    "Produção e transplante de mudas",
    "Irrigação por gotejamento",
    "Adubação de base e cobertura",
    "Manejo fitossanitário (MIP)",
    "Colheita e classificação"
  ],
  timeline: [
    {
      period: "3º período",
      title: "Bacharelado em Agronomia",
      place: "UniGoiás • Goiânia, GO",
      description:
        "Graduação voltada para ciência do solo, fisiologia vegetal, fitotecnia, irrigação, fitossanidade e gestão rural, aplicando o conteúdo técnico no manejo diário das lavouras.",
      accent: ""
    },
    {
      period: "Quase 4 anos",
      title: "Produção Agrícola em Hortaliças",
      place: "Fazenda em Goianira, GO",
      description:
        "Atuação prática em todas as etapas produtivas: preparo mecanizado do solo, montagem de irrigação por gotejamento, adubação, plantio, controle fitossanitário, colheita e classificação.",
      accent: "accent-sun"
    }
  ],
  gallery: [
    {
      id: 1,
      image: "img/trator-preparo.jpg",
      category: "Solo e Mecanização",
      title: "Preparo mecanizado do solo",
      description: "Operação de trator com grade aradora na descompactação do Latossolo Vermelho."
    },
    {
      id: 2,
      image: "img/preparo-solo-grade.jpg",
      category: "Solo e Mecanização",
      title: "Gradagem e nivelamento",
      description: "Incorporação de restos culturais e nivelamento da área antes da implantação da cultura."
    },
    {
      id: 3,
      image: "img/mudas-por-do-sol.jpg",
      category: "Plantio e Mudas",
      title: "Mudas prontas para transplante",
      description: "Bandejas com mudas uniformes, sistema radicular bem formado e boa sanidade."
    },
    {
      id: 4,
      image: "img/lavoura-inicial.jpg",
      category: "Plantio e Mudas",
      title: "Pegamento pós-transplante",
      description: "Lavoura recém-implantada de repolho com estande uniforme no Latossolo Vermelho."
    },
    {
      id: 5,
      image: "img/irrigacao-gotejamento.jpg",
      category: "Lavoura e Irrigação",
      title: "Irrigação localizada por gotejamento",
      description: "Linhas alinhadas com fita gotejadora para entrega eficiente de água diretamente na zona radicular."
    },
    {
      id: 6,
      image: "img/plantacao-repolho.jpg",
      category: "Lavoura e Irrigação",
      title: "Fechamento de entrelinhas",
      description: "Cultura de repolho em desenvolvimento vegetativo avançado e boa uniformidade de área."
    },
    {
      id: 7,
      image: "img/colheita-entardecer.jpg",
      category: "Colheita",
      title: "Colheita e classificação",
      description: "Colheita manual no ponto comercial e acondicionamento direto em caixas no campo."
    }
  ],
  contact: {
    title: "Vamos conversar sobre agronomia e estágios?",
    text:
      "Estou disponível para oportunidades de estágio em Goiânia e região, troca técnica sobre hortaliças e novos projetos no campo.",
    email: "raphaelofficial20@gmail.com",
    whatsapp: "https://wa.me/5562994949553",
    instagram: "https://instagram.com/_raphaeltrindade",
    linkedin: "https://linkedin.com"
  }
};

const NAV_ITEMS = [
  { id: "sobre", label: "Sobre" },
  { id: "atuacao", label: "Atuação" },
  { id: "ciclo", label: "Ciclo" },
  { id: "trajetoria", label: "Trajetória" },
  { id: "galeria", label: "Galeria" }
];

// Adicione novas culturas ou coloque o caminho das fotos em image: "img/sua-foto.jpg"
const CROP_CYCLES = [
  {
    id: "repolho",
    name: "Repolho",
    scientific: "Brassica oleracea var. capitata",
    duration: "Ciclo completo",
    location: "Fazenda em Goianira, GO",
    summary:
      "Manejo adotado na fazenda para a cultura do repolho: preparo convencional do solo, montagem da irrigação localizada, adubação de plantio, transplante de mudas, controle fitossanitário e colheita comercial.",
    stages: [
      {
        id: "rep-1",
        title: "Preparo do Solo",
        period: "Etapa 1 • Pré-plantio",
        image: "",
        notes:
          "Preparo convencional com trator e grade aradora no Latossolo Vermelho para descompactação, incorporação de restos culturais e nivelamento do leito de plantio.",
        tags: ["Latossolo Vermelho", "Gradagem", "Descompactação"]
      },
      {
        id: "rep-2",
        title: "Montagem da Irrigação",
        period: "Etapa 2 • Manejo hídrico",
        image: "",
        notes:
          "Instalação e alinhamento das linhas de irrigação na área, com conferência de pressão de serviço e uniformidade de distribuição de água antes do transplante.",
        tags: ["Gotejamento", "Pressão de serviço", "Uniformidade hídrica"]
      },
      {
        id: "rep-3",
        title: "Adubação de Base",
        period: "Etapa 3 • Fertilidade",
        image: "",
        notes:
          "Aplicação e incorporação da adubação de plantio para suprir a demanda nutricional inicial, favorecendo o enraizamento e o estabelecimento rápido das mudas.",
        tags: ["Adubação de base", "Fertilidade do solo", "Nutrição vegetal"]
      },
      {
        id: "rep-4",
        title: "Transplante das Mudas",
        period: "Etapa 4 • Implantação",
        image: "",
        notes:
          "Transplante das mudas com espaçamento padronizado em solo úmido, seguido de monitoramento nos primeiros dias para assegurar alto índice de pegamento e estande uniforme.",
        tags: ["Transplante", "Estande uniforme", "Pegamento"]
      },
      {
        id: "rep-5",
        title: "Controle Fitossanitário",
        period: "Etapa 5 • Condução da cultura",
        image: "",
        notes:
          "Monitoramento frequente de plantas daninhas e pragas como traça-das-crucíferas e lagartas. As aplicações de herbicidas e inseticidas são feitas no momento técnico adequado, respeitando rigorosamente o período de carência.",
        tags: ["MIP", "Herbicida", "Inseticida", "Período de carência"]
      },
      {
        id: "rep-6",
        title: "Colheita Comercial",
        period: "Etapa 6 • Pós-colheita",
        image: "",
        notes:
          "Com as cabeças bem compactadas e no padrão comercial de peso e firmeza, realiza-se o corte manual, toalete das folhas externas, classificação e acondicionamento em caixas.",
        tags: ["Ponto comercial", "Classificação", "Pós-colheita"]
      }
    ]
  },
  {
    id: "repolho-roxo",
    name: "Repolho Roxo",
    scientific: "Brassica oleracea var. capitata f. rubra",
    duration: "Ciclo completo",
    location: "Fazenda em Goianira, GO",
    summary:
      "Condução semelhante à do repolho verde, com atenção especial ao equilíbrio nutricional, à regularidade hídrica e ao tempo de formação para obter cabeças densas e bem pigmentadas.",
    stages: [
      {
        id: "rro-1",
        title: "Preparo do Solo",
        period: "Etapa 1 • Pré-plantio",
        image: "",
        notes:
          "Gradagem no Latossolo Vermelho para descompactação, incorporação de matéria orgânica residual e nivelamento uniforme da área de plantio.",
        tags: ["Latossolo Vermelho", "Gradagem", "Estrutura do solo"]
      },
      {
        id: "rro-2",
        title: "Montagem da Irrigação",
        period: "Etapa 2 • Manejo hídrico",
        image: "",
        notes:
          "Esticamento das linhas de gotejamento e checagem da vazão dos emissores, mantendo a umidade constante para evitar estresse hídrico na formação da cabeça.",
        tags: ["Irrigação localizada", "Vazão uniforme", "Lâmina d'água"]
      },
      {
        id: "rro-3",
        title: "Adubação de Base",
        period: "Etapa 3 • Fertilidade",
        image: "",
        notes:
          "Incorporação do adubo de plantio nas linhas para garantir boa disponibilidade de macronutrientes e micronutrientes essenciais ao desenvolvimento do repolho roxo.",
        tags: ["Adubação de plantio", "Equilíbrio nutricional", "Fertilidade"]
      },
      {
        id: "rro-4",
        title: "Transplante das Mudas",
        period: "Etapa 4 • Implantação",
        image: "",
        notes:
          "Plantio das mudas em espaçamento regular sobre solo previamente irrigado, acompanhando o pegamento inicial para manter a população de plantas planejada.",
        tags: ["Transplante", "População de plantas", "Espaçamento"]
      },
      {
        id: "rro-5",
        title: "Controle Fitossanitário",
        period: "Etapa 5 • Condução da cultura",
        image: "",
        notes:
          "Vistorias periódicas para controle de plantas daninhas, traça-das-crucíferas (Plutella xylostella) e lagartas desfolhadoras, aplicando defensivos de forma criteriosa e respeitando o período de carência.",
        tags: ["Traça-das-crucíferas", "Herbicida", "Inseticida", "Carência"]
      },
      {
        id: "rro-6",
        title: "Colheita Comercial",
        period: "Etapa 6 • Pós-colheita",
        image: "",
        notes:
          "Colheita manual quando a cabeça atinge compactação firme e coloração uniforme, seguida de limpeza das folhas envoltórias, classificação e embalagem em caixas.",
        tags: ["Compactação", "Classificação", "Acondicionamento"]
      }
    ]
  },
  {
    id: "milho",
    name: "Milho",
    scientific: "Zea mays",
    duration: "Da semeadura à colheita",
    location: "Fazenda em Goianira, GO",
    summary:
      "Manejo da cultura do milho na propriedade: preparo do solo, adubação de semeadura e cobertura nitrogenada, controle de plantas daninhas e lagarta-do-cartucho até o ponto de colheita.",
    stages: [
      {
        id: "mil-1",
        title: "Preparo do Solo",
        period: "Etapa 1 • Pré-plantio",
        image: "",
        notes:
          "Operação de gradagem para quebra de camadas compactadas, eliminação da vegetação espontânea e nivelamento da superfície, facilitando a emergência uniforme das plântulas.",
        tags: ["Latossolo Vermelho", "Gradagem", "Leito de semeadura"]
      },
      {
        id: "mil-2",
        title: "Adubação de Base",
        period: "Etapa 2 • Fertilidade",
        image: "",
        notes:
          "Aplicação do fertilizante formulado no sulco de semeadura para atender à demanda inicial de fósforo, potássio e nitrogênio no estabelecimento do sistema radicular.",
        tags: ["Adubação no sulco", "NPK", "Enraizamento"]
      },
      {
        id: "mil-3",
        title: "Semeadura",
        period: "Etapa 3 • Implantação",
        image: "",
        notes:
          "Semeadura com controle de profundidade e densidade populacional por metro linear, acompanhando a umidade do solo para garantir germinação rápida e estande homogêneo.",
        tags: ["Semeadura", "Densidade de plantio", "Emergência"]
      },
      {
        id: "mil-4",
        title: "Adubação de Cobertura",
        period: "Etapa 4 • Estádio vegetativo",
        image: "",
        notes:
          "Aplicação de adubação nitrogenada em cobertura no início do desenvolvimento vegetativo (estádios V4 a V6) para definir o potencial produtivo e o enchimento das espigas.",
        tags: ["Adubação nitrogenada", "Estádio V4-V6", "Potencial produtivo"]
      },
      {
        id: "mil-5",
        title: "Controle Fitossanitário",
        period: "Etapa 5 • Manejo da lavoura",
        image: "",
        notes:
          "Monitoramento constante de plantas daninhas no período crítico de competição e controle da lagarta-do-cartucho (Spodoptera frugiperda), intervindo no nível adequado para preservar a área foliar.",
        tags: ["Spodoptera frugiperda", "Herbicida", "Inseticida", "MIP"]
      },
      {
        id: "mil-6",
        title: "Colheita",
        period: "Etapa 6 • Ponto de colheita",
        image: "",
        notes:
          "Avaliação do enchimento de grãos e do ponto ideal de maturação conforme o destino comercial, realizando a colheita e a seleção das espigas com bom padrão.",
        tags: ["Enchimento de grãos", "Ponto comercial", "Seleção"]
      }
    ]
  },
  {
    id: "pepino",
    name: "Pepino",
    scientific: "Cucumis sativus",
    duration: "Colheita escalonada",
    location: "Fazenda em Goianira, GO",
    summary:
      "Produção de pepino com preparo cuidadoso do solo, irrigação frequente por gotejamento, condução adequada da rama, manejo preventivo de pragas e doenças e colheitas quase diárias.",
    stages: [
      {
        id: "pep-1",
        title: "Preparo do Solo",
        period: "Etapa 1 • Pré-plantio",
        image: "",
        notes:
          "Preparo mecanizado para obter solo bem estruturado e com boa drenagem, condição importante para o sistema radicular superficial e sensível das cucurbitáceas.",
        tags: ["Cucurbitáceas", "Drenagem", "Solo estruturado"]
      },
      {
        id: "pep-2",
        title: "Irrigação e Adubação",
        period: "Etapa 2 • Base e manejo hídrico",
        image: "",
        notes:
          "Montagem do sistema de gotejamento e adubação de base equilibrada. O pepino exige reposição hídrica constante para manter frutos bem formados e evitar deformações.",
        tags: ["Gotejamento", "Adubação de base", "Reposição hídrica"]
      },
      {
        id: "pep-3",
        title: "Implantação da Cultura",
        period: "Etapa 3 • Plantio",
        image: "",
        notes:
          "Plantio das mudas ou sementes no espaçamento recomendado junto à faixa úmida do gotejador, monitorando a emergência e o pegamento inicial para evitar falhas no estande.",
        tags: ["Implantação", "Espaçamento", "Estande"]
      },
      {
        id: "pep-4",
        title: "Condução da Cultura",
        period: "Etapa 4 • Desenvolvimento vegetativo",
        image: "",
        notes:
          "Organização da rama e manejo nutricional em cobertura durante o florescimento e a frutificação, favorecendo a insolação, a aeração foliar e a qualidade comercial dos frutos.",
        tags: ["Condução", "Florescimento", "Frutificação"]
      },
      {
        id: "pep-5",
        title: "Manejo Fitossanitário",
        period: "Etapa 5 • Sanidade foliar",
        image: "",
        notes:
          "Vistorias frequentes para identificação precoce de mosca-branca, pulgões, míldio e oídio. O controle é feito de forma técnica e preventiva, respeitando o intervalo de segurança.",
        tags: ["Mosca-branca", "Míldio e oídio", "Intervalo de segurança"]
      },
      {
        id: "pep-6",
        title: "Colheita Escalonada",
        period: "Etapa 6 • Pós-colheita",
        image: "",
        notes:
          "Por ter crescimento acelerado dos frutos, a colheita é realizada em intervalos curtos no ponto comercial ideal, seguida de seleção por calibre, retilinidade e acondicionamento em caixas.",
        tags: ["Colheita frequente", "Classificação por calibre", "Pós-colheita"]
      }
    ]
  },
  {
    id: "pimentao",
    name: "Pimentão",
    scientific: "Capsicum annuum",
    duration: "Ciclo produtivo longo",
    location: "Fazenda em Goianira, GO",
    summary:
      "Cultivo de pimentão com adubação reforçada, irrigação localizada, transplante de mudas sadias, tutoramento das plantas para suportar a carga de frutos e múltiplas colheitas.",
    stages: [
      {
        id: "pim-1",
        title: "Preparo do Solo",
        period: "Etapa 1 • Pré-plantio",
        image: "",
        notes:
          "Gradagem aradora e niveladora para estruturar bem o solo, favorecer a aeração das raízes e preparar adequadamente as linhas de plantio para um ciclo mais prolongado.",
        tags: ["Gradagem", "Aeração do solo", "Solanáceas"]
      },
      {
        id: "pim-2",
        title: "Irrigação e Adubação de Base",
        period: "Etapa 2 • Infraestrutura e nutrição",
        image: "",
        notes:
          "Instalação das linhas de gotejamento e adubação de base ajustada à alta exigência nutricional do pimentão, assegurando suporte desde o pegamento até a frutificação.",
        tags: ["Gotejamento", "Adubação de base", "Alta exigência"]
      },
      {
        id: "pim-3",
        title: "Transplante das Mudas",
        period: "Etapa 3 • Implantação",
        image: "",
        notes:
          "Transplante de mudas vigorosas e livres de pragas no espaçamento definido, mantendo o solo em capacidade de campo para reduzir o estresse pós-transplante.",
        tags: ["Mudas sadias", "Capacidade de campo", "Pegamento"]
      },
      {
        id: "pim-4",
        title: "Tutoramento das Plantas",
        period: "Etapa 4 • Condução",
        image: "",
        notes:
          "Instalação de estacas e condução com fitilho ao longo das linhas para dar sustentação mecânica às plantas, evitando tombamento e quebra de ramos sob carga de frutos.",
        tags: ["Tutoramento", "Estacas e fitilho", "Sustentação"]
      },
      {
        id: "pim-5",
        title: "Cobertura e Fitossanidade",
        period: "Etapa 5 • Condução da lavoura",
        image: "",
        notes:
          "Adubações de cobertura parceladas e monitoramento contínuo de tripes, ácaros, mosca-branca e doenças foliares, respeitando o manejo integrado e o período de carência.",
        tags: ["Cobertura parcelada", "Tripes e ácaros", "MIP"]
      },
      {
        id: "pim-6",
        title: "Colheita Comercial",
        period: "Etapa 6 • Pós-colheita",
        image: "",
        notes:
          "Colheitas sucessivas quando os frutos atingem tamanho comercial, boa espessura de polpa e brilho característico, com classificação por padrão e embalagem em caixas.",
        tags: ["Colheitas sucessivas", "Espessura de polpa", "Classificação"]
      }
    ]
  },
  {
    id: "pimenta-de-cheiro",
    name: "Pimenta de Cheiro",
    scientific: "Capsicum chinense",
    duration: "Colheita prolongada",
    location: "Fazenda em Goianira, GO",
    summary:
      "Manejo da pimenta de cheiro voltado para plantas produtivas por longo período: solo bem preparado, espaçamento adequado à copa, irrigação regular, nutrição em cobertura e colheitas contínuas.",
    stages: [
      {
        id: "pch-1",
        title: "Preparo do Solo",
        period: "Etapa 1 • Pré-plantio",
        image: "",
        notes:
          "Preparo do Latossolo Vermelho com gradagem para descompactação, boa drenagem e eliminação inicial de plantas daninhas antes da implantação das linhas.",
        tags: ["Latossolo Vermelho", "Gradagem", "Drenagem"]
      },
      {
        id: "pch-2",
        title: "Irrigação e Adubação",
        period: "Etapa 2 • Manejo hídrico e base",
        image: "",
        notes:
          "Montagem das linhas de gotejamento e aplicação da adubação de base para sustentar o desenvolvimento vegetativo e o longo período produtivo da cultura.",
        tags: ["Gotejamento", "Adubação de base", "Manejo hídrico"]
      },
      {
        id: "pch-3",
        title: "Transplante das Mudas",
        period: "Etapa 3 • Implantação",
        image: "",
        notes:
          "Transplante das mudas com espaçamento mais amplo, adequado ao porte e à abertura de copa de Capsicum chinense, favorecendo luminosidade e ventilação entre plantas.",
        tags: ["Espaçamento amplo", "Arquitetura de copa", "Transplante"]
      },
      {
        id: "pch-4",
        title: "Tratos Culturais e Cobertura",
        period: "Etapa 4 • Florescimento e pegamento",
        image: "",
        notes:
          "Controle de plantas daninhas nas entrelinhas, manejo hídrico equilibrado para evitar abortamento floral e adubações de cobertura que sustentam floradas sucessivas.",
        tags: ["Pegamento floral", "Adubação de cobertura", "Tratos culturais"]
      },
      {
        id: "pch-5",
        title: "Controle Fitossanitário",
        period: "Etapa 5 • Sanidade da lavoura",
        image: "",
        notes:
          "Monitoramento constante de ácaro-branco, pulgões, mosca-branca e manchas foliares, com intervenções técnicas pontuais e respeito rigoroso ao período de carência.",
        tags: ["Ácaro-branco", "Pulgões", "MIP", "Carência"]
      },
      {
        id: "pch-6",
        title: "Colheita Contínua",
        period: "Etapa 6 • Pós-colheita",
        image: "",
        notes:
          "Apanhas periódicas de frutos firmes, bem formados e com aroma característico, realizando seleção manual e acondicionamento adequado para preservar a qualidade pós-colheita.",
        tags: ["Apanhas contínuas", "Seleção manual", "Qualidade pós-colheita"]
      }
    ]
  }
];

function LeafIcon() {
  return html`
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  `;
}

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return html`
    <div ref=${ref} className=${`reveal ${visible ? "visible" : ""} ${className}`}>
      ${children}
    </div>
  `;
}

function scrollToSection(e, id) {
  e.preventDefault();
  if (!id) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }
  if (window.location.hash) {
    try {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch (_) {}
  }
}

function Header({ activeSection, scrollProgress }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (e, id) => {
    scrollToSection(e, id);
    setMenuOpen(false);
  };

  return html`
    <header className="site-header">
      <div className="container">
        <div className="nav-shell">
          <nav aria-label="Navegação principal">
            <a href="#" className="logo" onClick=${(e) => handleNavClick(e, null)}>
              <span className="logo-icon"><${LeafIcon} /></span>
              <span className="logo-text">
                <strong>${PROFILE.name}</strong>
                <small>AGRO • UNIGOIÁS</small>
              </span>
            </a>

            <ul className=${`nav-links ${menuOpen ? "open" : ""}`}>
              ${NAV_ITEMS.map(
                (item) => html`
                  <li key=${item.id}>
                    <a
                      href=${`#${item.id}`}
                      className=${activeSection === item.id ? "active" : ""}
                      onClick=${(e) => handleNavClick(e, item.id)}
                    >
                      ${item.label}
                    </a>
                  </li>
                `
              )}
            </ul>

            <div className="nav-actions">
              <a
                href="#contato"
                className=${`nav-cta ${activeSection === "contato" ? "active" : ""}`}
                onClick=${(e) => handleNavClick(e, "contato")}
              >
                <span className="cta-dot" aria-hidden="true"></span>
                <span>Contato</span>
              </a>

              <button
                type="button"
                className="nav-toggle"
                aria-label="Abrir menu"
                aria-expanded=${menuOpen}
                onClick=${() => setMenuOpen((prev) => !prev)}
              >
                ${menuOpen ? "✕" : "☰"}
              </button>
            </div>
          </nav>

          <div className="scroll-progress-track" aria-hidden="true">
            <div className="scroll-progress" style=${{ width: `${scrollProgress}%` }}></div>
          </div>
        </div>
      </div>
    </header>
  `;
}

function Hero() {
  return html`
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <${Reveal}>
            <div className="hero-badge">
              <span className="badge-dot" aria-hidden="true"></span>
              <span>${PROFILE.heroBadge}</span>
            </div>
            <h1>
              ${PROFILE.headlineStart} <span>${PROFILE.headlineHighlight}</span>
            </h1>
            <p className="hero-lead">${PROFILE.lead}</p>
            <div className="btn-group">
              <a
                href="#galeria"
                className="btn btn-primary"
                onClick=${(e) => scrollToSection(e, "galeria")}
              >
                Ver rotina no campo
              </a>
              <a
                href="#contato"
                className="btn btn-secondary"
                onClick=${(e) => scrollToSection(e, "contato")}
              >
                Entrar em contato
              </a>
            </div>
            <div className="hero-stats">
              ${PROFILE.stats.map(
                (stat) => html`
                  <div key=${stat.label} className="stat-item">
                    <span className="stat-value">${stat.value}</span>
                    <span className="stat-label">${stat.label}</span>
                  </div>
                `
              )}
            </div>
          <//>

          <${Reveal} className="hero-photo-wrap">
            <div className="hero-photo-frame">
              <img src=${PROFILE.portrait} alt=${`Foto de ${PROFILE.name} na lavoura`} />
            </div>
            <div className="floating-card">
              <div className="floating-icon" aria-hidden="true">🌱</div>
              <div>
                <strong>${PROFILE.course}</strong>
                <span>${PROFILE.university}</span>
              </div>
            </div>
          <//>
        </div>
      </div>
    </section>
  `;
}

function About() {
  return html`
    <section id="sobre">
      <div className="container">
        <${Reveal}>
          <div className="about-grid">
            <div className="about-photo">
              <img src=${PROFILE.aboutPhoto} alt="Colheita no campo ao pôr do sol" />
              <div className="about-photo-caption">${PROFILE.aboutPhotoCaption}</div>
            </div>

            <div className="about-card">
              <span className="section-kicker">Sobre mim</span>
              <h2 className="section-heading">Da prática no campo à graduação</h2>
              ${PROFILE.aboutParagraphs.map((p, i) => html`<p key=${i}>${p}</p>`)}
              <div className="about-highlights">
                ${PROFILE.highlights.map(
                  (item) => html`
                    <span key=${item.label} className=${`highlight-pill ${item.tone}`}>
                      ${item.label}
                    </span>
                  `
                )}
              </div>
            </div>
          </div>
        <//>
      </div>
    </section>
  `;
}

function Areas() {
  return html`
    <section id="atuacao">
      <div className="container">
        <${Reveal}>
          <span className="section-kicker">Atuação no campo</span>
          <h2 className="section-heading">Prática nas etapas da produção</h2>
          <p className="section-sub">
            Quase 4 anos de rotina em lavouras de hortaliças, atuando do preparo do solo até a pós-colheita.
          </p>

          <div className="areas-grid">
            ${PROFILE.areas.map(
              (area) => html`
                <article key=${area.title} className="area-card">
                  <div className="area-thumb">
                    <img src=${area.image} alt=${area.title} loading="lazy" />
                    <span className="area-tag">${area.tag}</span>
                  </div>
                  <div className="area-body">
                    <h3>${area.title}</h3>
                    <p>${area.description}</p>
                  </div>
                </article>
              `
            )}
          </div>

          <div className="skills-wrap">
            <h3>Competências técnicas e rotina de campo</h3>
            <ul className="skills-list">
              ${PROFILE.skills.map((skill) => html`<li key=${skill}>${skill}</li>`)}
            </ul>
          </div>
        <//>
      </div>
    </section>
  `;
}

function CropCycleSection() {
  const [selectedCropId, setSelectedCropId] = useState(CROP_CYCLES[0].id);
  const [stageIndex, setStageIndex] = useState(0);

  const currentCrop = CROP_CYCLES.find((c) => c.id === selectedCropId) || CROP_CYCLES[0];
  const safeStageIndex = Math.min(stageIndex, Math.max(0, currentCrop.stages.length - 1));
  const currentStage = currentCrop.stages[safeStageIndex];
  const progressPercent =
    currentCrop.stages.length > 1
      ? (safeStageIndex / (currentCrop.stages.length - 1)) * 100
      : 100;

  return html`
    <section id="ciclo">
      <div className="container">
        <${Reveal}>
          <span className="section-kicker">Manejo por cultura</span>
          <h2 className="section-heading">Ciclo produtivo das culturas</h2>
          <p className="section-sub">
            Etapas do manejo adotado na fazenda em Goianira, do preparo do solo até a colheita comercial.
          </p>

          ${CROP_CYCLES.length > 1 &&
          html`
            <div className="crop-tabs" role="tablist" aria-label="Culturas registradas">
              ${CROP_CYCLES.map(
                (crop) => html`
                  <button
                    key=${crop.id}
                    type="button"
                    role="tab"
                    aria-selected=${crop.id === currentCrop.id}
                    className=${`crop-tab ${crop.id === currentCrop.id ? "active" : ""}`}
                    onClick=${() => {
                      setSelectedCropId(crop.id);
                      setStageIndex(0);
                    }}
                  >
                    <span className="crop-tab-name">${crop.name}</span>
                    <span className="crop-tab-meta">
                      ${crop.stages.length} ${crop.stages.length === 1 ? "etapa" : "etapas"}
                    </span>
                  </button>
                `
              )}
            </div>
          `}

          <div className="cycle-board">
            <div className="cycle-meta-bar">
              <div>
                <h3>${currentCrop.name}</h3>
                <span className="crop-scientific">${currentCrop.scientific}</span>
              </div>
              <div className="cycle-badges">
                <span className="highlight-pill pill-green">${currentCrop.duration}</span>
                <span className="highlight-pill pill-sun">${currentCrop.location}</span>
              </div>
            </div>

            <p className="cycle-summary">${currentCrop.summary}</p>

            <div className="cycle-stepper">
              <div className="stepper-track" aria-hidden="true">
                <div className="stepper-fill" style=${{ width: `${progressPercent}%` }}></div>
              </div>
              <div className="stepper-list">
                ${currentCrop.stages.map(
                  (stage, idx) => html`
                    <button
                      key=${stage.id}
                      type="button"
                      className=${`step-node ${idx === safeStageIndex ? "active" : ""} ${idx < safeStageIndex ? "completed" : ""}`}
                      onClick=${() => setStageIndex(idx)}
                    >
                      <span className="step-num">${String(idx + 1).padStart(2, "0")}</span>
                      <span className="step-label">${stage.title}</span>
                    </button>
                  `
                )}
              </div>
            </div>

            ${currentStage &&
            html`
              <article className="stage-spotlight" key=${currentStage.id}>
                <div className=${`stage-media ${currentStage.image ? "" : "empty"}`}>
                  ${currentStage.image
                    ? html`<img src=${currentStage.image} alt=${currentStage.title} />`
                    : html`
                        <div className="stage-placeholder">
                          <div className="placeholder-icon" aria-hidden="true">📷</div>
                          <strong>Foto em breve</strong>
                          <span>Imagem técnica desta etapa será adicionada em breve</span>
                        </div>
                      `}
                  <span className="stage-badge">
                    Etapa ${String(safeStageIndex + 1).padStart(2, "0")} de ${String(currentCrop.stages.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="stage-details">
                  <span className="stage-period">${currentStage.period}</span>
                  <h4>${currentStage.title}</h4>
                  <p className="stage-notes">${currentStage.notes}</p>

                  <div className="stage-tags">
                    ${currentStage.tags.map((tag) => html`<span key=${tag}>${tag}</span>`)}
                  </div>

                  <div className="stage-footer">
                    <div className="stage-nav">
                      <button
                        type="button"
                        className="btn-step"
                        disabled=${safeStageIndex === 0}
                        onClick=${() => setStageIndex((i) => Math.max(0, i - 1))}
                      >
                        ← Anterior
                      </button>
                      <button
                        type="button"
                        className="btn-step"
                        disabled=${safeStageIndex === currentCrop.stages.length - 1}
                        onClick=${() =>
                          setStageIndex((i) => Math.min(currentCrop.stages.length - 1, i + 1))
                        }
                      >
                        Próxima →
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            `}
          </div>
        <//>
      </div>
    </section>
  `;
}

function Trajectory() {
  return html`
    <section id="trajetoria">
      <div className="container">
        <${Reveal}>
          <span className="section-kicker">Formação e experiência</span>
          <h2 className="section-heading">Formação acadêmica e atuação</h2>
          <p className="section-sub">
            Conciliando a graduação em Agronomia em Goiânia com a rotina prática de produção agrícola.
          </p>

          <div className="timeline">
            ${PROFILE.timeline.map(
              (item) => html`
                <article key=${item.title} className=${`timeline-card ${item.accent}`}>
                  <span className="timeline-period">${item.period}</span>
                  <h3>${item.title}</h3>
                  <div className="timeline-place">${item.place}</div>
                  <p>${item.description}</p>
                </article>
              `
            )}
          </div>
        <//>
      </div>
    </section>
  `;
}

function Gallery() {
  const categories = [
    "Todas",
    ...Array.from(new Set(PROFILE.gallery.map((item) => item.category)))
  ];
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visiblePhotos =
    selectedCategory === "Todas"
      ? PROFILE.gallery
      : PROFILE.gallery.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % visiblePhotos.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev - 1 + visiblePhotos.length) % visiblePhotos.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const currentPhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  return html`
    <section id="galeria">
      <div className="container">
        <${Reveal}>
          <div className="gallery-header">
            <div>
              <span className="section-kicker">Registros de campo</span>
              <h2 className="section-heading">Rotina na área de produção</h2>
              <p className="section-sub">
                Clique em qualquer foto para ampliar e ver detalhes de cada etapa do manejo.
              </p>
            </div>

            <div className="filter-bar" role="group" aria-label="Filtrar fotos por etapa">
              ${categories.map(
                (cat) => html`
                  <button
                    key=${cat}
                    type="button"
                    className=${`filter-btn ${selectedCategory === cat ? "active" : ""}`}
                    onClick=${() => {
                      setSelectedCategory(cat);
                      setLightboxIndex(null);
                    }}
                  >
                    ${cat}
                  </button>
                `
              )}
            </div>
          </div>

          <div className="gallery-grid">
            ${visiblePhotos.map(
              (photo, index) => html`
                <button
                  key=${photo.id}
                  type="button"
                  className="gallery-item"
                  onClick=${() => setLightboxIndex(index)}
                >
                  <img src=${photo.image} alt=${photo.title} loading="lazy" />
                  <div className="gallery-overlay">
                    <span className="gallery-cat">${photo.category}</span>
                    <h3>${photo.title}</h3>
                    <p>${photo.description}</p>
                  </div>
                </button>
              `
            )}
          </div>
        <//>
      </div>

      ${currentPhoto &&
      html`
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label=${currentPhoto.title}
          onClick=${() => setLightboxIndex(null)}
        >
          <div className="lightbox-content" onClick=${(e) => e.stopPropagation()}>
            <img src=${currentPhoto.image} alt=${currentPhoto.title} />
            <div className="lightbox-caption">
              <div>
                <h3>${currentPhoto.title}</h3>
                <p>${currentPhoto.description}</p>
              </div>
              <div className="lightbox-controls">
                <button
                  type="button"
                  className="lightbox-btn"
                  aria-label="Foto anterior"
                  onClick=${() =>
                    setLightboxIndex((lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length)
                  }
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="lightbox-btn"
                  aria-label="Próxima foto"
                  onClick=${() => setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)}
                >
                  ›
                </button>
                <button
                  type="button"
                  className="lightbox-btn"
                  aria-label="Fechar"
                  onClick=${() => setLightboxIndex(null)}
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        </div>
      `}
    </section>
  `;
}

function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    const email = PROFILE.contact.email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return html`
    <section id="contato">
      <div className="container">
        <${Reveal}>
          <div className="contact-banner">
            <span className="section-kicker">Contato</span>
            <h2>${PROFILE.contact.title}</h2>
            <p>${PROFILE.contact.text}</p>
            <div className="contact-actions">
              <a
                href=${PROFILE.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sun"
              >
                Chamar no WhatsApp ↗
              </a>
              <a href=${`mailto:${PROFILE.contact.email}`} className="btn btn-glass">
                ${PROFILE.contact.email}
              </a>
              <button type="button" onClick=${handleCopyEmail} className="btn btn-glass">
                ${copied ? "E-mail copiado ✓" : "Copiar e-mail"}
              </button>
              <a
                href=${PROFILE.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-glass"
              >
                Instagram ↗
              </a>
              <a
                href=${PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-glass"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        <//>
      </div>
    </section>
  `;
}

const BG_MOTES = [
  { left: "6%", size: 7, duration: 15, delay: -2, tone: "green", drift: 26 },
  { left: "14%", size: 5, duration: 19, delay: -9, tone: "sun", drift: -20 },
  { left: "22%", size: 9, duration: 22, delay: -5, tone: "emerald", drift: 32 },
  { left: "31%", size: 6, duration: 16, delay: -12, tone: "sun", drift: -24 },
  { left: "39%", size: 8, duration: 20, delay: -4, tone: "green", drift: 20 },
  { left: "48%", size: 5, duration: 14, delay: -7, tone: "emerald", drift: -18 },
  { left: "56%", size: 10, duration: 24, delay: -14, tone: "sun", drift: 28 },
  { left: "64%", size: 6, duration: 17, delay: -3, tone: "green", drift: -26 },
  { left: "73%", size: 8, duration: 21, delay: -11, tone: "emerald", drift: 22 },
  { left: "81%", size: 6, duration: 15, delay: -6, tone: "sun", drift: -22 },
  { left: "89%", size: 9, duration: 18, delay: -10, tone: "green", drift: 18 },
  { left: "94%", size: 5, duration: 23, delay: -15, tone: "sun", drift: -16 }
];

const BG_LEAVES = [
  { left: "8%", size: 22, duration: 26, delay: -4, spin: 18 },
  { left: "26%", size: 18, duration: 31, delay: -16, spin: -22 },
  { left: "46%", size: 24, duration: 28, delay: -9, spin: 24 },
  { left: "68%", size: 19, duration: 33, delay: -21, spin: -16 },
  { left: "86%", size: 22, duration: 25, delay: -12, spin: 20 }
];

function AmbientBackground() {
  return html`
    <div className="ambient-bg" aria-hidden="true">
      <div className="bg-aurora">
        <span className="bg-orb orb-1"></span>
        <span className="bg-orb orb-2"></span>
        <span className="bg-orb orb-3"></span>
        <span className="bg-orb orb-4"></span>
      </div>

      <svg
        className="bg-topo"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g className="topo-group topo-group-a">
          <path d="M-80 180C140 90 310 270 540 190C770 110 950 20 1180 120C1320 180 1420 130 1540 90" />
          <path d="M-100 250C150 155 330 330 580 250C830 170 980 85 1210 180C1350 240 1440 195 1540 165" />
          <path d="M-90 330C180 235 360 400 620 320C880 240 1030 165 1250 255C1380 310 1460 270 1550 240" />
        </g>
        <g className="topo-group topo-group-b">
          <path d="M-80 610C170 520 370 690 640 600C910 510 1090 430 1310 540C1420 595 1480 565 1540 535" />
          <path d="M-90 695C190 600 400 765 680 675C960 585 1130 510 1340 620C1440 670 1490 645 1550 615" />
          <path d="M-80 780C210 690 430 840 720 755C1010 670 1180 600 1380 705C1460 745 1500 730 1550 705" />
        </g>
      </svg>

      <div className="bg-grid"></div>

      <div className="bg-motes">
        ${BG_MOTES.map(
          (mote, idx) => html`
            <span
              key=${idx}
              className=${`bg-mote tone-${mote.tone}`}
              style=${{
                left: mote.left,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                "--dur": `${mote.duration}s`,
                "--delay": `${mote.delay}s`,
                "--drift": `${mote.drift}px`
              }}
            ></span>
          `
        )}
      </div>

      <div className="bg-leaves">
        ${BG_LEAVES.map(
          (leaf, idx) => html`
            <span
              key=${idx}
              className="bg-leaf"
              style=${{
                left: leaf.left,
                "--size": `${leaf.size}px`,
                "--dur": `${leaf.duration}s`,
                "--delay": `${leaf.delay}s`,
                "--spin": `${leaf.spin}deg`
              }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
              </svg>
            </span>
          `
        )}
      </div>
    </div>
  `;
}

function Footer() {
  return html`
    <footer>
      <div className="container footer-inner">
        <p>© ${new Date().getFullYear()} ${PROFILE.name} — Agronomia</p>
        <p>UniGoiás • Goiânia, GO</p>
      </div>
    </footer>
  `;
}

function App() {
  const [activeSection, setActiveSection] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const sectionIds = [...NAV_ITEMS.map((item) => item.id), "contato"];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
      const clamped = Math.min(100, Math.max(0, progress));
      setScrollProgress(clamped);
      doc.style.setProperty("--scroll-progress", clamped.toFixed(2));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return html`
    <${React.Fragment}>
      <${AmbientBackground} />
      <${Header} activeSection=${activeSection} scrollProgress=${scrollProgress} />
      <main>
        <${Hero} />
        <${About} />
        <${Areas} />
        <${CropCycleSection} />
        <${Trajectory} />
        <${Gallery} />
        <${Contact} />
      </main>
      <${Footer} />
    <//>
  `;
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(html`<${App} />`);
