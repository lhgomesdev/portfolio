const translations = {
  en: {
    skip: "Skip to content",
    navWork: "Work",
    navAbout: "About",
    navContact: "Contact",
    heroNote: "teaching is explaining until it makes sense. programming is the same trick.",
    heroEyebrow: "AI Developer at Gentrop · former teacher",
    heroLine1: "I build AI agents",
    heroLine2: "that",
    heroLine3: "explain themselves.",
    heroBio: "I work with generative AI in production: agents, MCP servers, LLM orchestration and RAG on Google Cloud. Before that, I taught programming logic, game development and English to more than 15 classes. I still design systems the way I planned lessons: the hard part decided by rules you can check, and every answer able to say <em>why</em>.",
    workTitle: "Selected work",
    osKicker: "Fraud detection · group project, 2026",
    osDesc: "A simulated digital bank with an anti-fraud engine that finds <strong>money mule accounts</strong> used in Pix scams. The engine builds the transfer network as a graph and gives each account a risk score from 0 to 100 that comes with its reasons, so an analyst can decide instead of trusting a black box.",
    osFact1: "recall on the simulator",
    osFact2: "precision on the simulator",
    osFact3: "services: auth, bank, engine, web",
    osLive: "Live app ↗",
    osEngine: "Engine code ↗",
    osBank: "Bank code ↗",
    osAside: "The free hosting sleeps: the first visit can take about 3 minutes.",
    osImgAlt: "OrangeSentinel analyst queue: each suspicious account shows its score and the reasons behind it",
    osCaption: "The analyst queue: every alert says why the account looks like a mule.",
    kycKicker: "AI agent · compliance, 2026",
    kycDesc: "An agent that screens a new client for an audit firm (KYC/AML) and writes a preliminary opinion. The risk level is decided by plain, tested Python; the LLM only writes the text, and a final check rejects any text that contradicts the decision. Unavailable sources, namesakes and tampered evidence never pass as \"low risk\". Accepting a client stays a human decision.",
    kycFact1: "reference cases, edge cases included",
    kycFact2: "automated tests, no network",
    kycFact3: "decisions made by the LLM",
    kycCode: "Code ↗",
    kycHl1: "← source down",
    kycHl2: "← namesake",
    kycHl3: "← evidence lies",
    kycCaption: "Part of the demo output (in Portuguese, like the product). When in doubt, the agent escalates.",
    otherTitle: "Other things I've built",
    verbboDesc: "A teaching compiler that turns Portuguese sentences into Java, through lexing, parsing, semantic analysis and code generation. Group project for college.",
    botDesc: "A Discord bot for my Daggerheart tabletop table: Hope and Fear rolls, a persistent Fear tracker, character sheets and encounters with autocomplete.",
    pitagorasDesc: "A digital version of the math board game \"Pitágoras\", with a timed solo mode and local multiplayer.",
    financeDesc: "A multi-user personal finance app with a dashboard, recurring expenses and login lockout.",
    casinoDesc: "A planning calculator for the Diamond Casino Heist in GTA Online. Built for my own crew.",
    aboutTitle: "About",
    aboutP1: "I like understanding why an agent answers the way it does, trying different architectures and writing down what I learn. Teaching left me with a habit: if I can't explain a system in two sentences, it isn't finished yet.",
    aboutP2: "I speak Portuguese (native), English (C1) and some Spanish (A2).",
    tl1When: "now",
    tl1What: "AI Developer, Gentrop",
    tl1Desc: "Generative AI in production: MCP servers, agents, LLM orchestration and RAG on GCP.",
    tl2What: "Programming & English teacher, CNA+",
    tl2Desc: "15+ classes in programming logic, game development and English.",
    tl3When: "until 2027",
    tl3What: "B.S. Computer Science, Anhembi Morumbi",
    tl3Desc: "Expected in the second half of 2027.",
    toolsTitle: "What I work with",
    toolsAi: "AI",
    toolsCloud: "Cloud & data",
    toolsCode: "Code",
    toolsDesk: "On my desk",
    toolsDeskText: "Python and Google Cloud at work; Pokémon Shield (dex grind &amp; shiny hunting) off the clock.",
    contactTitle: "Contact",
    contactLine: "Looking for a mid-level role in AI. The best way to reach me is LinkedIn.",
    pokemonCaption: "a few personal favorites",
    pokemonCopyright: "Pokémon sprites © Nintendo / Game Freak / The Pokémon Company. Fan reference only, no affiliation.",
    footerCredit: "Designed and built by hand by Luiz Henrique Gomes. No framework, no build step."
  },
  pt: {
    skip: "Pular para o conteúdo",
    navWork: "Projetos",
    navAbout: "Sobre",
    navContact: "Contato",
    heroNote: "ensinar é explicar até fazer sentido. programar é o mesmo truque.",
    heroEyebrow: "AI Developer na Gentrop · ex-professor",
    heroLine1: "Construo agentes de IA",
    heroLine2: "que",
    heroLine3: "se explicam.",
    heroBio: "Trabalho com IA generativa em produção: agentes, servidores MCP, orquestração de LLMs e RAG no Google Cloud. Antes disso, dei aula de lógica de programação, desenvolvimento de jogos e inglês para mais de 15 turmas. Ainda desenho sistemas como planejava aulas: a parte difícil decidida por regras que dá pra conferir, e toda resposta capaz de dizer <em>por quê</em>.",
    workTitle: "Trabalhos em destaque",
    osKicker: "Detecção de fraude · projeto em grupo, 2026",
    osDesc: "Um banco digital simulado com um motor antifraude que encontra <strong>contas laranja</strong> usadas em golpes de Pix. O motor monta a rede de transferências como um grafo e dá a cada conta um score de risco de 0 a 100 acompanhado dos motivos, para o analista decidir em vez de confiar numa caixa-preta.",
    osFact1: "de recall no simulador",
    osFact2: "de precisão no simulador",
    osFact3: "serviços: auth, banco, motor, web",
    osLive: "Aplicação no ar ↗",
    osEngine: "Código do motor ↗",
    osBank: "Código do banco ↗",
    osAside: "A hospedagem gratuita hiberna: o primeiro acesso pode levar uns 3 minutos.",
    osImgAlt: "Fila do analista no OrangeSentinel: cada conta suspeita mostra o score e os motivos",
    osCaption: "A fila do analista: cada alerta diz por que a conta parece laranja.",
    kycKicker: "Agente de IA · compliance, 2026",
    kycDesc: "Um agente que faz a triagem de um cliente novo para uma firma de auditoria (KYC/AML) e escreve um parecer preliminar. O nível de risco é decidido por Python puro e testado; o LLM só redige, e uma checagem final rejeita qualquer texto que contradiga a decisão. Fonte fora do ar, homônimo e evidência adulterada nunca passam como \"risco leve\". Aceitar o cliente continua sendo decisão humana.",
    kycFact1: "casos de referência, com os de borda",
    kycFact2: "testes automatizados, sem rede",
    kycFact3: "decisões tomadas pelo LLM",
    kycCode: "Código ↗",
    kycHl1: "← fonte fora do ar",
    kycHl2: "← homônimo",
    kycHl3: "← evidência mente",
    kycCaption: "Trecho da saída da demo. Na dúvida, o agente escala.",
    otherTitle: "Outras coisas que construí",
    verbboDesc: "Um compilador didático que transforma frases em português em Java, passando por análise léxica, sintática, semântica e geração de código. Projeto em grupo da faculdade.",
    botDesc: "Um bot de Discord para a minha mesa de Daggerheart: rolagens de Esperança e Medo, rastreador de Medo persistente, fichas e encontros com autocompletar.",
    pitagorasDesc: "Uma versão digital do jogo de tabuleiro \"Pitágoras\", com modo solo contra o tempo e multiplayer local.",
    financeDesc: "Um app de finanças pessoais multiusuário, com dashboard, gastos recorrentes e bloqueio de login.",
    casinoDesc: "Uma calculadora de planejamento do Golpe ao Cassino Diamond no GTA Online. Feita para a minha crew.",
    aboutTitle: "Sobre",
    aboutP1: "Gosto de entender por que um agente responde do jeito que responde, testar arquiteturas diferentes e anotar o que aprendo. Dar aula me deixou uma mania: se não consigo explicar um sistema em duas frases, ele ainda não está pronto.",
    aboutP2: "Falo português (nativo), inglês (C1) e um pouco de espanhol (A2).",
    tl1When: "agora",
    tl1What: "AI Developer, Gentrop",
    tl1Desc: "IA generativa em produção: servidores MCP, agentes, orquestração de LLMs e RAG no GCP.",
    tl2What: "Professor de programação e inglês, CNA+",
    tl2Desc: "Mais de 15 turmas de lógica de programação, desenvolvimento de jogos e inglês.",
    tl3When: "até 2027",
    tl3What: "Ciência da Computação, Anhembi Morumbi",
    tl3Desc: "Previsão de conclusão no segundo semestre de 2027.",
    toolsTitle: "Com o que trabalho",
    toolsAi: "IA",
    toolsCloud: "Nuvem e dados",
    toolsCode: "Código",
    toolsDesk: "Na mesa agora",
    toolsDeskText: "Python e Google Cloud no trabalho; Pokémon Shield (completando a dex e caçando shinies) fora do expediente.",
    contactTitle: "Contato",
    contactLine: "Procurando uma vaga pleno em IA. O melhor jeito de falar comigo é pelo LinkedIn.",
    pokemonCaption: "alguns dos meus favoritos",
    pokemonCopyright: "Sprites de Pokémon © Nintendo / Game Freak / The Pokémon Company. Só referência de fã, sem afiliação.",
    footerCredit: "Desenhado e construído à mão por Luiz Henrique Gomes. Sem framework, sem build step."
  }
};

const langToggle = document.getElementById('langToggle');

function setLanguage(lang) {
  const t = translations[lang];
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key]) el.innerHTML = t[key];
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const key = el.dataset.i18nAlt;
    if (t[key]) el.alt = t[key];
  });
  langToggle.textContent = lang === 'pt' ? 'EN' : 'PT';
  langToggle.setAttribute('aria-label', lang === 'pt' ? 'Read in English' : 'Ler em português');
  localStorage.setItem('lang', lang);
}

langToggle.addEventListener('click', () => {
  setLanguage(document.documentElement.lang === 'en' ? 'pt' : 'en');
});

const saved = localStorage.getItem('lang');
const preferred = saved || (navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en');
if (preferred === 'pt') setLanguage('pt');
