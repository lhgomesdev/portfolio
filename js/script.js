const translations = {
  en: {
    skip: "Skip to content",
    navWork: "Projects",
    navAbout: "About",
    navContact: "Contact",
    heroEyebrow: "AI Developer at Gentrop",
    heroLine1: "I build AI agents",
    heroLine2: "that",
    heroLine3: "explain themselves.",
    heroBio: "I work with generative AI in production: agents, MCP servers, LLM orchestration and RAG on Google Cloud. I like systems where the important decisions are made by rules you can verify, and where every answer can tell you <em>why</em>.",
    workTitle: "Projects",
    filterLabel: "Filter projects",
    fAll: "All",
    fAi: "AI",
    fBackend: "Backend",
    fWeb: "Web",
    fFun: "Games & fun",
    statusAll: "{n} projects",
    statusSome: "{n} of {total} projects",
    osKicker: "Fraud detection · 2026",
    osDesc: "A simulated digital bank with an anti-fraud engine that finds <strong>money mule accounts</strong> used in Pix scams. The engine turns the transfer network into a graph and gives each account a 0–100 risk score that comes with its reasons.",
    osFact1: "recall",
    osFact2: "precision",
    osFact3: "microservices",
    osLive: "Open the live app ↗",
    osEngine: "Engine code",
    osBank: "Bank code",
    osImgAlt: "OrangeSentinel analyst queue: each suspicious account shows its score and the reasons behind it",
    kycKicker: "AI agent · compliance · 2026",
    kycDesc: "An agent that screens new clients for an audit firm (KYC/AML). The risk level is decided by tested Python; the LLM only writes the opinion, and a final check rejects any text that contradicts the decision. When in doubt, it escalates to a human.",
    kycFact1: "reference cases",
    kycFact2: "tests",
    kycFact3: "decisions by the LLM",
    kycCode: "See the code ↗",
    kycHl1: "← source down",
    kycHl2: "← namesake",
    kycHl3: "← evidence lies",
    kycTermLabel: "Part of the demo output",
    verbboKicker: "Compiler · college",
    verbboDesc: "A teaching compiler that turns Portuguese sentences into Java: lexer, parser, semantic analysis and code generation.",
    botKicker: "Discord bot · RPG",
    botDesc: "A bot for my Daggerheart table: Hope and Fear rolls, a persistent Fear tracker, character sheets and encounters with autocomplete.",
    botDice: "rolled with Hope",
    pitagorasKicker: "Board game · web",
    pitagorasDesc: "A digital version of the math board game \"Pitágoras\", with a timed solo mode and local multiplayer.",
    financeKicker: "Personal finance · web",
    financeDesc: "A multi-user personal finance app with a dashboard, recurring expenses and login lockout.",
    casinoKicker: "Calculator · GTA Online",
    casinoDesc: "A planning calculator for the Diamond Casino Heist. Built for my own crew.",
    siteCta: "Open the site ↗",
    codeCta: "See the code ↗",
    playCta: "Play ↗",
    openCta: "Open ↗",
    aboutTitle: "About",
    aboutP1: "I like understanding why an agent answers the way it does, trying different architectures and writing down what I learn. My favorite kind of problem is the one where an AI has to be useful <em>and</em> auditable.",
    aboutP2: "I speak Portuguese (native), English (C1) and some Spanish (A2).",
    tl1When: "now",
    tl1What: "AI Developer, Gentrop",
    tl1Desc: "Generative AI in production: MCP servers, agents, LLM orchestration and RAG on GCP.",
    tl2What: "Programming instructor, CNA+",
    tl3When: "until 2027",
    tl3What: "B.S. Computer Science, Anhembi Morumbi",
    tl3Desc: "Expected in the second half of 2027.",
    toolsTitle: "What I work with",
    toolsAi: "AI",
    toolsCloud: "Cloud & data",
    toolsCode: "Code",
    toolsDesk: "Off the clock",
    toolsDeskText: "Pokémon Shield (dex grind &amp; shiny hunting) and Daggerheart sessions.",
    contactTitle: "Contact",
    contactLine: "Looking for a mid-level role in AI. The best way to reach me is LinkedIn.",
    pokemonCaption: "a few personal favorites",
    pokemonCopyright: "Pokémon sprites © Nintendo / Game Freak / The Pokémon Company. Fan reference only, no affiliation.",
    footerCredit: "Designed and built by Luiz Henrique Gomes. Handmade in plain HTML, CSS and JavaScript.",
    themeToDark: "Switch to dark mode",
    themeToLight: "Switch to light mode"
  },
  pt: {
    skip: "Pular para o conteúdo",
    navWork: "Projetos",
    navAbout: "Sobre",
    navContact: "Contato",
    heroEyebrow: "AI Developer na Gentrop",
    heroLine1: "Construo agentes de IA",
    heroLine2: "que",
    heroLine3: "se explicam.",
    heroBio: "Trabalho com IA generativa em produção: agentes, servidores MCP, orquestração de LLMs e RAG no Google Cloud. Gosto de sistemas em que as decisões importantes saem de regras que dá pra conferir, e em que toda resposta sabe dizer <em>por quê</em>.",
    workTitle: "Projetos",
    filterLabel: "Filtrar projetos",
    fAll: "Todos",
    fAi: "IA",
    fBackend: "Backend",
    fWeb: "Web",
    fFun: "Jogos e diversão",
    statusAll: "{n} projetos",
    statusSome: "{n} de {total} projetos",
    osKicker: "Detecção de fraude · 2026",
    osDesc: "Um banco digital simulado com um motor antifraude que encontra <strong>contas laranja</strong> usadas em golpes de Pix. O motor transforma a rede de transferências num grafo e dá a cada conta um score de risco de 0 a 100 acompanhado dos motivos.",
    osFact1: "de recall",
    osFact2: "de precisão",
    osFact3: "microsserviços",
    osLive: "Abrir a aplicação ↗",
    osEngine: "Código do motor",
    osBank: "Código do banco",
    osImgAlt: "Fila do analista no OrangeSentinel: cada conta suspeita mostra o score e os motivos",
    kycKicker: "Agente de IA · compliance · 2026",
    kycDesc: "Um agente que faz a triagem de clientes novos para uma firma de auditoria (KYC/AML). O nível de risco é decidido por Python testado; o LLM só redige o parecer, e uma checagem final rejeita qualquer texto que contradiga a decisão. Na dúvida, escala para um humano.",
    kycFact1: "casos de referência",
    kycFact2: "testes",
    kycFact3: "decisões tomadas pelo LLM",
    kycCode: "Ver o código ↗",
    kycHl1: "← fonte fora do ar",
    kycHl2: "← homônimo",
    kycHl3: "← evidência mente",
    kycTermLabel: "Trecho da saída da demo",
    verbboKicker: "Compilador · faculdade",
    verbboDesc: "Um compilador didático que transforma frases em português em Java: análise léxica, sintática, semântica e geração de código.",
    botKicker: "Bot de Discord · RPG",
    botDesc: "Um bot para a minha mesa de Daggerheart: rolagens de Esperança e Medo, rastreador de Medo persistente, fichas e encontros com autocompletar.",
    botDice: "rolada com Esperança",
    pitagorasKicker: "Jogo de tabuleiro · web",
    pitagorasDesc: "Uma versão digital do jogo de tabuleiro \"Pitágoras\", com modo solo contra o tempo e multiplayer local.",
    financeKicker: "Finanças pessoais · web",
    financeDesc: "Um app de finanças pessoais multiusuário, com dashboard, gastos recorrentes e bloqueio de login.",
    casinoKicker: "Calculadora · GTA Online",
    casinoDesc: "Uma calculadora de planejamento do Golpe ao Cassino Diamond. Feita para a minha crew.",
    siteCta: "Abrir o site ↗",
    codeCta: "Ver o código ↗",
    playCta: "Jogar ↗",
    openCta: "Abrir ↗",
    aboutTitle: "Sobre",
    aboutP1: "Gosto de entender por que um agente responde do jeito que responde, testar arquiteturas diferentes e anotar o que aprendo. Meu tipo favorito de problema é aquele em que a IA precisa ser útil <em>e</em> auditável.",
    aboutP2: "Falo português (nativo), inglês (C1) e um pouco de espanhol (A2).",
    tl1When: "agora",
    tl1What: "AI Developer, Gentrop",
    tl1Desc: "IA generativa em produção: servidores MCP, agentes, orquestração de LLMs e RAG no GCP.",
    tl2What: "Instrutor de programação, CNA+",
    tl3When: "até 2027",
    tl3What: "Ciência da Computação, Anhembi Morumbi",
    tl3Desc: "Previsão de conclusão no segundo semestre de 2027.",
    toolsTitle: "Com o que trabalho",
    toolsAi: "IA",
    toolsCloud: "Nuvem e dados",
    toolsCode: "Código",
    toolsDesk: "Fora do expediente",
    toolsDeskText: "Pokémon Shield (completando a dex e caçando shinies) e sessões de Daggerheart.",
    contactTitle: "Contato",
    contactLine: "Procurando uma vaga pleno em IA. O melhor jeito de falar comigo é pelo LinkedIn.",
    pokemonCaption: "alguns dos meus favoritos",
    pokemonCopyright: "Sprites de Pokémon © Nintendo / Game Freak / The Pokémon Company. Só referência de fã, sem afiliação.",
    footerCredit: "Desenhado e construído por Luiz Henrique Gomes. Feito à mão em HTML, CSS e JavaScript puro.",
    themeToDark: "Ativar modo escuro",
    themeToLight: "Ativar modo claro"
  }
};

const langToggle = document.getElementById('langToggle');
const themeToggle = document.getElementById('themeToggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const cards = [...document.querySelectorAll('.card')];
const filters = [...document.querySelectorAll('.filter')];
const filterStatus = document.getElementById('filterStatus');
let lang = 'en';
let activeFilter = 'all';

function t(key) {
  return translations[lang][key];
}

function updateStatus() {
  const visible = cards.filter(c => !c.hidden).length;
  const template = visible === cards.length ? t('statusAll') : t('statusSome');
  filterStatus.textContent = template.replace('{n}', visible).replace('{total}', cards.length);
}

function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (t(el.dataset.i18n)) el.innerHTML = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    if (t(el.dataset.i18nAlt)) el.alt = t(el.dataset.i18nAlt);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    if (t(el.dataset.i18nAria)) el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });
  langToggle.textContent = lang === 'pt' ? 'EN' : 'PT';
  langToggle.setAttribute('aria-label', lang === 'pt' ? 'Read in English' : 'Ler em português');
  localStorage.setItem('lang', lang);
  updateThemeButton();
  updateStatus();
}

function applyFilter(filter) {
  activeFilter = filter;
  filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
  const show = () => {
    cards.forEach(card => {
      card.hidden = filter !== 'all' && !card.dataset.tags.split(' ').includes(filter);
    });
    updateStatus();
  };
  // Troca animada onde o navegador suporta View Transitions
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.startViewTransition(show);
  } else {
    show();
  }
}

filters.forEach(b => b.addEventListener('click', () => applyFilter(b.dataset.filter)));

// A luz do card acompanha o ponteiro; o nome de transição faz cada card deslizar ao filtrar
cards.forEach((card, i) => {
  card.style.viewTransitionName = `card-${i}`;
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

// Em telas de toque não existe hover: o efeito do card roda enquanto ele está no meio da tela
if (matchMedia('(hover: none)').matches && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => e.target.classList.toggle('in-view', e.isIntersecting));
  }, { rootMargin: '-35% 0px -35% 0px' });
  cards.forEach(card => io.observe(card));
}

function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeToggle.textContent = dark ? '☀︎' : '☾';
  themeToggle.setAttribute('aria-label', t(dark ? 'themeToLight' : 'themeToDark'));
  themeMeta.content = dark ? '#14120f' : '#f5efe3';
}

themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
  updateThemeButton();
});

langToggle.addEventListener('click', () => setLanguage(lang === 'en' ? 'pt' : 'en'));

const saved = localStorage.getItem('lang');
setLanguage(saved || (navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'));
