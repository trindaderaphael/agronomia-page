const { useState, useEffect, useRef } = React;
const html = htm.bind(React.createElement);

const PROFILE = {
  name: "Raphael Trindade",
  course: "Graduando em Agronomia",
  university: "UniGoiás — Goiânia, GO",
  location: "Goianira, Goiás",
  experienceYears: "~4 anos",
  heroBadge: "Agronomia • UniGoiás — Goiânia, GO",
  headlineStart: "Da vivência no campo à",
  headlineHighlight: "ciência agronômica.",
  lead:
    "Estudante de Agronomia na UniGoiás com quase 4 anos de experiência prática trabalhando ao lado do meu pai na produção agrícola — do preparo do solo à colheita.",
  portrait: "img/perfil.jpg",
  aboutPhoto: "img/colheita-entardecer.jpg",
  aboutPhotoCaption: "Colheita de repolho ao entardecer — rotina construída com dedicação em família.",
  aboutParagraphs: [
    "Minha conexão com o agronegócio vem da prática diária: trabalho junto com meu pai há quase 4 anos, acompanhando cada etapa da lavoura de perto. Aprendi no campo o valor do planejamento, do cuidado com o solo vermelho de Goiás e da atenção aos detalhes que garantem uma produção saudável.",
    "Hoje curso Agronomia na UniGoiás, em Goiânia, unindo essa bagagem prática de família ao conhecimento técnico e científico — sempre buscando manejo eficiente, sustentabilidade e alta produtividade no campo."
  ],
  highlights: [
    { label: "UniGoiás • Goiânia", tone: "pill-green" },
    { label: "~4 anos de campo", tone: "pill-sun" },
    { label: "Solo do Cerrado", tone: "pill-earth" },
    { label: "Irrigação & Hortaliças", tone: "pill-sky" }
  ],
  stats: [
    { value: "~4 anos", label: "Prática com meu pai" },
    { value: "UniGoiás", label: "Agronomia • Goiânia" },
    { value: "Ciclo completo", label: "Do solo à colheita" }
  ],
  areas: [
    {
      tag: "Mecanização",
      title: "Preparo de Solo",
      description:
        "Operação de trator e grade aradora no preparo do solo vermelho, buscando estrutura adequada para o desenvolvimento radicular.",
      image: "img/trator-preparo.jpg"
    },
    {
      tag: "Semeadura & Plantio",
      title: "Produção de Mudas",
      description:
        "Acompanhamento de mudas em bandejas desde a emergência, prezando por vigor, sanidade e ótimo pegamento no plantio.",
      image: "img/mudas-por-do-sol.jpg"
    },
    {
      tag: "Manejo Hídrico",
      title: "Irrigação & Hortaliças",
      description:
        "Uso de irrigação localizada por gotejamento e condução de lavouras de hortaliças com foco em eficiência e uniformidade.",
      image: "img/irrigacao-gotejamento.jpg"
    },
    {
      tag: "Produção",
      title: "Condução & Colheita",
      description:
        "Monitoramento do desenvolvimento da cultura de repolho até o ponto ideal de colheita, classificação e organização em caixas.",
      image: "img/plantacao-repolho.jpg"
    }
  ],
  skills: [
    "Olericultura",
    "Manejo e Preparo de Solo",
    "Mecanização Agrícola",
    "Produção de Mudas",
    "Irrigação por Gotejamento",
    "Acompanhamento de Lavoura",
    "Planejamento de Colheita",
    "Gestão de Produção Familiar"
  ],
  timeline: [
    {
      period: "Em andamento",
      title: "Bacharelado em Agronomia",
      place: "UniGoiás — Centro Universitário de Goiás (Goiânia, GO)",
      description:
        "Formação superior voltada para ciência do solo, fisiologia vegetal, fitotecnia, irrigação, fitossanidade e gestão do agronegócio, integrando teoria acadêmica à realidade do produtor.",
      accent: ""
    },
    {
      period: "Há quase 4 anos",
      title: "Produção Agrícola Familiar",
      place: "Trabalho em parceria com meu pai — Região de Goiânia, GO",
      description:
        "Atuação prática em todas as fases do cultivo: preparo mecanizado do solo, produção e transplante de mudas, manejo de irrigação, tratos culturais em hortaliças e colheita.",
      accent: "accent-sun"
    }
  ],
  gallery: [
    {
      id: 1,
      image: "img/trator-preparo.jpg",
      category: "Solo & Máquinas",
      title: "Preparo mecanizado do solo",
      description: "Trator com grade aradora preparando o solo vermelho para um novo ciclo produtivo."
    },
    {
      id: 2,
      image: "img/preparo-solo-grade.jpg",
      category: "Solo & Máquinas",
      title: "Gradagem em área de plantio",
      description: "Incorporação de palhada e nivelamento das faixas de cultivo sob o céu de Goiás."
    },
    {
      id: 3,
      image: "img/mudas-por-do-sol.jpg",
      category: "Plantio & Mudas",
      title: "Mudas vigorosas ao pôr do sol",
      description: "Bandejas de mudas bem formadas e uniformes, prontas para ir ao campo."
    },
    {
      id: 4,
      image: "img/lavoura-inicial.jpg",
      category: "Plantio & Mudas",
      title: "Estabelecimento da lavoura",
      description: "Plantas jovens de repolho recém-estabelecidas com ótimo pegamento no solo vermelho."
    },
    {
      id: 5,
      image: "img/irrigacao-gotejamento.jpg",
      category: "Lavoura & Irrigação",
      title: "Cultivo com gotejamento",
      description: "Linhas alinhadas com sistema de irrigação localizada para melhor aproveitamento de água."
    },
    {
      id: 6,
      image: "img/plantacao-repolho.jpg",
      category: "Lavoura & Irrigação",
      title: "Lavoura de repolho em pleno vigor",
      description: "Área uniforme e fechada em desenvolvimento avançado sob o sol do Cerrado."
    },
    {
      id: 7,
      image: "img/colheita-entardecer.jpg",
      category: "Colheita",
      title: "Colheita ao entardecer",
      description: "Resultado de meses de trabalho em família: caixas abastecidas no fim de tarde."
    }
  ],
  contact: {
    title: "Vamos conversar sobre agronomia, estágios ou parcerias?",
    text:
      "Estou sempre aberto a trocar experiências sobre o agro, oportunidades de estágio em Goiânia e região, ou novos projetos no campo.",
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
  { id: "galeria", label: "No Campo" }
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
      "Passo a passo real do nosso cultivo na fazenda: preparo do solo, montagem da irrigação, adubação da terra, plantio e controle fitossanitário até o dia da colheita.",
    stages: [
      {
        id: "rep-1",
        title: "Preparo do Solo",
        period: "Etapa 1 • Pré-plantio",
        image: "",
        notes:
          "Tudo começa no preparo do solo com trator e grade aradora. Descompactamos o Latossolo Vermelho, incorporamos os restos culturais e deixamos o terreno solto e nivelado para o novo ciclo.",
        tags: ["Latossolo Vermelho", "Trator & Grade", "Descompactação"]
      },
      {
        id: "rep-2",
        title: "Montagem da Irrigação",
        period: "Etapa 2 • Infraestrutura",
        image: "",
        notes:
          "Com a terra preparada, montamos e alinhamos todo o sistema de irrigação na área. Conferimos pressão, linhas e distribuição de água para garantir umidade uniforme desde o primeiro dia.",
        tags: ["Montagem no campo", "Distribuição hídrica", "Alinhamento"]
      },
      {
        id: "rep-3",
        title: "Adubação da Terra",
        period: "Etapa 3 • Fertilidade",
        image: "",
        notes:
          "Aplicamos e incorporamos a adubação de base na terra para equilibrar os nutrientes do solo, preparando um ambiente fértil que garante arranque vigoroso logo após o plantio.",
        tags: ["Adubação de base", "Fertilidade do solo", "Nutrição"]
      },
      {
        id: "rep-4",
        title: "Plantio",
        period: "Etapa 4 • Implantação",
        image: "",
        notes:
          "Com o solo adubado e irrigado, realizamos o plantio das mudas com espaçamento uniforme. Acompanhamos de perto o pegamento inicial para garantir um estande bem fechado e saudável.",
        tags: ["Plantio de mudas", "Espaçamento", "Pegamento inicial"]
      },
      {
        id: "rep-5",
        title: "Controle (Herbicida / Inseticida)",
        period: "Etapa 5 • Condução da lavoura",
        image: "",
        notes:
          "Durante todo o desenvolvimento até o ponto de colheita, fazemos o monitoramento constante da lavoura e o controle com herbicidas e inseticidas no momento certo, mantendo a área limpa de plantas daninhas e protegida contra pragas — sempre respeitando o período de carência.",
        tags: ["Herbicida", "Inseticida", "Monitoramento", "Sanidade"]
      },
      {
        id: "rep-6",
        title: "Colheita",
        period: "Etapa 6 • Dia da colheita",
        image: "",
        notes:
          "Chegado o ponto ideal de maturação, peso e firmeza, realizamos a colheita manual e a organização em caixas — coroando todo o cuidado feito desde o preparo do solo.",
        tags: ["Ponto de colheita", "Classificação", "Caixas no campo"]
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
              <h2 className="section-heading">Raízes no campo, olhar para o futuro do agro</h2>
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
          <span className="section-kicker">Experiência prática</span>
          <h2 className="section-heading">Vivência em cada etapa da produção</h2>
          <p className="section-sub">
            Quase 4 anos trabalhando diariamente com meu pai me deram domínio prático das principais etapas do cultivo no campo.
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
            <h3>Conhecimentos & Rotina Agronômica</h3>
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
          <span className="section-kicker">Diário da Fazenda</span>
          <h2 className="section-heading">Ciclo completo de cultivo</h2>
          <p className="section-sub">
            Acompanhe passo a passo como conduzimos nossas plantas na fazenda — do preparo do solo até o dia da colheita.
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
                          <span>Registro fotográfico desta etapa será adicionado em breve</span>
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
          <span className="section-kicker">Formação & Experiência</span>
          <h2 className="section-heading">Minha trajetória até aqui</h2>
          <p className="section-sub">
            A combinação entre a faculdade de Agronomia em Goiânia e o trabalho diário em família fortalece minha visão técnica e prática.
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
              <span className="section-kicker">Registros reais</span>
              <h2 className="section-heading">Meu dia a dia no campo</h2>
              <p className="section-sub">
                Clique em qualquer foto para ampliar e ver de perto cada fase do nosso trabalho.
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
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return html`
    <${React.Fragment}>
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
