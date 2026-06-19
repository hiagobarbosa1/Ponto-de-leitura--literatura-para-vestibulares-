const floatingMenu = document.getElementById("floatingMenu");
const heroSection = document.querySelector(".hero");
const bookFilter = document.getElementById("bookFilter");
const vestibularFilter = document.getElementById("vestibularFilter");
const searchButton = document.getElementById("searchQuestionsButton");
const resetButton = document.getElementById("resetFilters");
const resultsSection = document.getElementById("resultsSection");
const modalBackdrop = document.querySelector(".modal-backdrop");
const questionsList = document.getElementById("questionsList");
const questionCards = document.querySelectorAll(".question-card");
const summaryBook = document.getElementById("summaryBook");
const summaryVestibular = document.getElementById("summaryVestibular");

function updateFloatingMenu() {
  if (!heroSection || !floatingMenu) return;
  const trigger = 150;
  if (window.scrollY > trigger) {
    floatingMenu.classList.add("visible");
  } else {
    floatingMenu.classList.remove("visible");
  }
}

function hideResults() {
  if (resultsSection) resultsSection.classList.add("hidden");
  if (questionsList) questionsList.classList.add("hidden");
  document.body.classList.remove("modal-open");
}

function updateResultsSummary() {
  if (!summaryBook || !summaryVestibular) return;
  summaryBook.textContent = bookFilter && bookFilter.value ? bookFilter.value : "Todos os livros";
  summaryVestibular.textContent = vestibularFilter && vestibularFilter.value ? vestibularFilter.value : "Todos os vestibulares";
}

function filterQuestions() {
  if (!questionCards.length) return 0;

  const bookValue = bookFilter ? bookFilter.value.toLowerCase() : "";
  const vestibularValue = vestibularFilter ? vestibularFilter.value.toLowerCase() : "";
  let totalVisible = 0;

  questionCards.forEach((card) => {
    const bookName = card.dataset.book ? card.dataset.book.toLowerCase() : "";
    const vestibularName = card.dataset.vestibular ? card.dataset.vestibular.toLowerCase() : "";
    const matchesBook = !bookValue || bookName.includes(bookValue);
    const matchesVestibular = !vestibularValue || vestibularName.includes(vestibularValue);
    const shouldShow = matchesBook && matchesVestibular;
    card.style.display = shouldShow ? "" : "none";
    if (shouldShow) totalVisible++;
  });

  return totalVisible;
}

function showResults() {
  updateResultsSummary();
  if (resultsSection) resultsSection.classList.remove("hidden");
  if (questionsList) questionsList.classList.remove("hidden");
  document.body.classList.add("modal-open");
}

if (searchButton) {
  searchButton.addEventListener("click", () => {
    filterQuestions();
    showResults();
  });
}

if (resetButton) {
  resetButton.addEventListener("click", () => {
    hideResults();
  });
}

if (modalBackdrop) {
  modalBackdrop.addEventListener("click", () => {
    hideResults();
  });
}

function bindSubmitButtons() {
  const answers = document.querySelectorAll(".submit-answer");
  answers.forEach((button) => {
    button.addEventListener("click", () => {
      const form = button.closest(".question-form");
      const selected = form.querySelector("input[type='radio']:checked");
      if (!selected) {
        alert("Selecione uma alternativa antes de enviar.");
        return;
      }
      alert(`Resposta enviada: ${selected.value}`);
    });
  });
}

// Inicializa barra de progresso no cartão 'Continue Lendo'
function initContinueProgress() {
  const cp = document.querySelector('.continue-progress');
  if (!cp) return;
  const fill = cp.querySelector('.progress-fill');
  const text = cp.querySelector('.progress-text');
  const pct = parseInt(cp.dataset.progress, 10) || 0;
  requestAnimationFrame(() => {
    fill.style.width = pct + '%';
    text.textContent = pct + '%';
  });
}
/*==============================carrossel============================*/
function initBookCarousel() {
  const carousels = document.querySelectorAll('.shelf-carousel');
  if (!carousels.length) return;

  carousels.forEach((carousel) => {
    const track = carousel.querySelector('.shelf');
    if (!track) return;

    const prevButton = carousel.querySelector('.carousel-control.prev');
    const nextButton = carousel.querySelector('.carousel-control.next');

    if (prevButton) prevButton.remove();
    if (nextButton) nextButton.remove();
  });
}

/*===================================livros===================*/
const bookDetailData = {
  marilia: {
    title: 'Marília de Dirceu',
    author: 'Tomás Antônio Gonzaga',
    image: 'img/MaríliadeDirceu.jpg',
    summary: 'Uma coletânea de poemas árcades que mistura amor idealizado, saudade e relacionamentos livres em um cenário bucólico. A voz lírica celebra a natureza, a simplicidade e a paixão por Marília, enquanto revela as tensões pessoais do autor.',
    essay: 'Use este livro para discutir o Arcadismo, a idealização amorosa e a importância da natureza como refúgio. Ele funciona bem como repertório para temas sobre sentimentos, memória afetiva, liberdade e a construção de identidade na poesia.',
    themes: ['Amor idealizado', 'Arcadismo e natureza', 'Saudade', 'Liberdade e simplicidade'],
    related: ['memorias', 'cancao', 'iracema']
  },
  memorias: {
    title: 'Memórias Póstumas de Brás Cubas',
    author: 'Machado de Assis',
    image: 'img/MemóriasPóstumasdeBrásCubas.jpg',
    summary: 'Narrado por um defunto-autor, o romance expõe ironia, crítica social e o vazio das ambições humanas. Brás Cubas reflete sobre sua vida, os personagens que conheceu e as contradições da sociedade brasileira do século XIX.',
    essay: 'Este livro é ótimo para tratar de ironia, crítica social e a desconstrução do eu narrativo. Use como repertório em redações sobre subjetividade, adultério, falsidade social e o papel do observador na literatura.',
    themes: ['Ironia e crítica social', 'Narrador defunto', 'Vaidade e ambição', 'Realismo psicológico'],
    related: ['marilia', 'quaresma', 'iracema']
  },
  cancao: {
    title: 'Canção para Ninar Menino Grande',
    author: 'Carlos Drummond de Andrade',
    image: 'img/Cançãoparaninarmeninogrande.jpg',
    summary: 'A obra celebra a infância, a esperança e a preservação de afetos em um cenário urbano. O poema fala de memórias, sonhos e do desejo de proteger a inocência diante dos desafios da vida adulta.',
    essay: 'Use este título em redações sobre infância, memória afetiva e cultura popular. Ele serve como repertório para discutir como literatura e poesia resgatam experiências íntimas e oferecem resistência à perda das raízes.',
    themes: ['Infância e memória', 'Esperança', 'Proteção afetiva', 'Resistência cultural'],
    related: ['marilia', 'memorias', 'quaresma']
  },
  iracema: {
    title: 'Iracema',
    author: 'José de Alencar',
    image: 'img/Iracema.jpg',
    summary: 'Romance indianista que narra o amor entre a indígena Iracema e o português Martim. A obra cria uma mitologia da formação do Brasil, com ênfase na natureza, na mestiçagem e na construção de uma identidade nacional.',
    essay: 'Utilize Iracema para discutir identidade nacional, miscigenação e a relação entre cultura indígena e europeia. É um bom repertório para temas sobre Brasilidade, história e a construção de narrativas nacionais.',
    themes: ['Brasilidade', 'Mestiçagem', 'Natureza e mito', 'Contato cultural'],
    related: ['memorias', 'cancao', 'quaresma']
  },
  quaresma: {
    title: 'Triste Fim de Policarpo Quaresma',
    author: 'Lima Barreto',
    image: 'img/TristefimdePolicarpoQuaresma.jpg',
    summary: 'Romance crítico que mostra a frustração de Policarpo Quaresma, um brasileiro idealista que acredita no país, mas é derrotado pela burocracia e pela rigidez social. A obra expõe as contradições do nacionalismo e do desprezo político.',
    essay: 'Use este livro em redações sobre patriotismo, crítica social e a distância entre ideais e realidade. Ele é forte como repertório para falar de injustiça, sonho brasileiro e a fragilidade das instituições.',
    themes: ['Nacionalismo e crítica social', 'Idealismo vs realidade', 'Burocracia', 'Injustiça'],
    related: ['iracema', 'memorias', 'cancao']
  }
};

function openBookModal(key) {
  const detail = bookDetailData[key];
  const modal = document.getElementById('bookDetailModal');
  if (!detail || !modal) return;

  modal.querySelector('.book-detail-image img').src = detail.image;
  modal.querySelector('.book-detail-image img').alt = `Capa de ${detail.title}`;
  modal.querySelector('.book-detail-title').textContent = detail.title;
  modal.querySelector('.book-detail-author').textContent = `por ${detail.author}`;
  modal.querySelector('.book-detail-summary').textContent = detail.summary;
  modal.querySelector('.book-detail-essay').textContent = detail.essay;

  const themesList = modal.querySelector('.book-detail-themes');
  themesList.innerHTML = '';
  detail.themes.forEach((theme) => {
    const li = document.createElement('li');
    li.textContent = theme;
    themesList.appendChild(li);
  });

  const relatedContainer = modal.querySelector('.book-detail-related');
  relatedContainer.innerHTML = '';
  detail.related.forEach((relatedKey) => {
    const relatedData = bookDetailData[relatedKey];
    if (!relatedData) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'book-detail-related-book';
    button.addEventListener('click', () => openBookModal(relatedKey));
    button.innerHTML = `
      <img src="${relatedData.image}" alt="Capa de ${relatedData.title}" />
      <span>${relatedData.title}</span>
    `;
    relatedContainer.appendChild(button);
  });

  modal.classList.remove('hidden');
  modal.classList.add('open');
  document.body.classList.add('modal-open');
}

function closeBookModal() {
  const modal = document.getElementById('bookDetailModal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.classList.remove('modal-open');
  setTimeout(() => modal.classList.add('hidden'), 280);
}

function initBookDetailModal() {
  const items = document.querySelectorAll('.book-item[data-key]');
  const modal = document.getElementById('bookDetailModal');
  if (!items.length || !modal) return;

  items.forEach((item) => {
    item.addEventListener('click', () => {
      openBookModal(item.dataset.key);
    });
  });

  const closeButton = modal.querySelector('.book-detail-close');
  const backdrop = modal.querySelector('[data-book-modal-close]');

  if (closeButton) {
    closeButton.addEventListener('click', closeBookModal);
  }

  if (backdrop) {
    backdrop.addEventListener('click', closeBookModal);
  }

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeBookModal();
    }
  });
}

const authorDetailData = {
  tomas: {
    name: 'Tomás Antônio Gonzaga',
    period: 'Arcadismo',
    image: 'img/tomás antonio gonzaga.jpg',
    work: 'Marília de Dirceu',
    bio: 'Poeta luso-brasileiro do século XVIII, ligado ao Arcadismo e à Inconfidência Mineira. Sua obra combina linguagem amorosa, idealização da natureza e simplicidade clássica.',
    themes: ['Amor idealizado', 'Natureza como refúgio', 'Vida simples', 'Poesia árcade']
  },
  machado: {
    name: 'Machado de Assis',
    period: 'Realismo brasileiro',
    image: 'img/machado de assis.jpg',
    work: 'Memórias Póstumas de Brás Cubas',
    bio: 'Um dos maiores nomes da literatura brasileira. Sua escrita é marcada por ironia, análise psicológica, crítica social e narradores que questionam o próprio leitor.',
    themes: ['Ironia', 'Crítica social', 'Psicologia das personagens', 'Narrador complexo']
  },
  alencar: {
    name: 'José de Alencar',
    period: 'Romantismo',
    image: 'img/jose de alencar.jpg',
    work: 'Iracema',
    bio: 'Romancista central do Romantismo brasileiro. Escreveu obras indianistas, urbanas e regionalistas, ajudando a construir imagens literárias da identidade nacional.',
    themes: ['Nacionalismo', 'Indianismo', 'Natureza brasileira', 'Formação do Brasil']
  },
  conceicao: {
    name: 'Conceição Evaristo',
    period: 'Literatura contemporânea',
    image: 'img/conceição evaristo.jpg',
    work: 'Canção para Ninar Menino Grande',
    bio: 'Escritora brasileira contemporânea conhecida pela escrevivência, conceito que une memória, experiência e criação literária para narrar vidas negras e periféricas.',
    themes: ['Escrevivência', 'Memória', 'Identidade negra', 'Afeto e resistência']
  },
  lima: {
    name: 'Lima Barreto',
    period: 'Pré-Modernismo',
    image: 'img/lima barreto.jpg',
    work: 'Triste Fim de Policarpo Quaresma',
    bio: 'Autor crítico da Primeira República, expôs desigualdades, burocracias e ilusões nacionalistas com linguagem direta e olhar atento aos excluídos.',
    themes: ['Crítica social', 'Nacionalismo', 'Burocracia', 'Desigualdade']
  }
};

function openAuthorModal(key) {
  const detail = authorDetailData[key];
  const modal = document.getElementById('authorDetailModal');
  if (!detail || !modal) return;

  modal.querySelector('.author-detail-image img').src = detail.image;
  modal.querySelector('.author-detail-image img').alt = `Retrato de ${detail.name}`;
  modal.querySelector('.author-detail-name').textContent = detail.name;
  modal.querySelector('.author-detail-period').textContent = detail.period;
  modal.querySelector('.author-detail-bio').textContent = detail.bio;
  modal.querySelector('.author-detail-work').textContent = detail.work;

  const themesList = modal.querySelector('.author-detail-themes');
  themesList.innerHTML = '';
  detail.themes.forEach((theme) => {
    const li = document.createElement('li');
    li.textContent = theme;
    themesList.appendChild(li);
  });

  modal.classList.remove('hidden');
  modal.classList.add('open');
  document.body.classList.add('modal-open');
}

function closeAuthorModal() {
  const modal = document.getElementById('authorDetailModal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.classList.remove('modal-open');
  setTimeout(() => modal.classList.add('hidden'), 280);
}

function initAuthorDetailModal() {
  const cards = document.querySelectorAll('.autor-card[data-author-key]');
  const modal = document.getElementById('authorDetailModal');
  if (!cards.length || !modal) return;

  cards.forEach((card) => {
    card.addEventListener('click', () => openAuthorModal(card.dataset.authorKey));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openAuthorModal(card.dataset.authorKey);
      }
    });
  });

  const closeButton = modal.querySelector('.author-detail-close');
  const backdrop = modal.querySelector('[data-author-modal-close]');

  if (closeButton) {
    closeButton.addEventListener('click', closeAuthorModal);
  }

  if (backdrop) {
    backdrop.addEventListener('click', closeAuthorModal);
  }

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeAuthorModal();
    }
  });
}

function initMobileMenu() {
  // cria e anexa um botão hamburger e painel mobile somente em telas pequenas
  if (window._mobileMenuInitialized) return;

  function createMenuElements() {
    let mobileNav = document.querySelector('.mobile-nav');
    if (!mobileNav) {
      mobileNav = document.createElement('div');
      mobileNav.className = 'mobile-nav';
      mobileNav.setAttribute('aria-hidden', 'true');
      mobileNav.innerHTML = `
        <nav>
          <a href="index.html">Início</a>
          <a href="estante.html">Minha Estante</a>
          <a href="repertorio.html">Repertórios</a>
          <a href="questoes.html">Questões</a>
        </nav>
      `;
      document.body.appendChild(mobileNav);
    }

    let hamburger = document.querySelector('.hamburger');
    if (!hamburger) {
      hamburger = document.createElement('button');
      hamburger.className = 'hamburger';
      hamburger.setAttribute('aria-label', 'Abrir menu');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.innerHTML = '<span></span><span></span><span></span>';
      // posição fixa para não alterar o fluxo da página
      hamburger.style.position = 'fixed';
      hamburger.style.top = '10px';
      hamburger.style.left = '10px';
      hamburger.style.zIndex = '1300';
      hamburger.style.background = 'transparent';
      hamburger.style.border = 'none';
      document.body.appendChild(hamburger);
    }

    return { hamburger, mobileNav };
  }

  function bindMenu(hamburger, mobileNav) {
    if (hamburger._menuBound) return;

    function closeMenu() {
      document.body.classList.remove('nav-open');
      hamburger.setAttribute('aria-expanded', 'false');
    }

    hamburger.addEventListener('click', () => {
      const expanded = hamburger.getAttribute('aria-expanded') === 'true';
      if (expanded) closeMenu();
      else {
        document.body.classList.add('nav-open');
        hamburger.setAttribute('aria-expanded', 'true');
      }
    });

    mobileNav.addEventListener('click', (ev) => {
      const a = ev.target.closest('a');
      if (a) closeMenu();
      if (ev.target === mobileNav) closeMenu();
    });

    hamburger._menuBound = true;
  }

  function ensureMenu() {
    if (window.innerWidth <= 900) {
      const elems = createMenuElements();
      bindMenu(elems.hamburger, elems.mobileNav);
      window._mobileMenuInitialized = true;
    } else {
      // fechar se estiver aberto
      document.body.classList.remove('nav-open');
    }
  }

  ensureMenu();
  window.addEventListener('resize', () => {
    if (window.innerWidth <= 900) ensureMenu();
    else document.body.classList.remove('nav-open');
  });
}

function initHomeMenuFooterLimit() {
  const menu = document.querySelector('.home-bottom-menu');
  const footer = document.querySelector('.site-footer');
  if (!menu || !footer) return;

  function updateMenuVisibility() {
    const footerTop = footer.getBoundingClientRect().top;
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    menu.classList.toggle('menu-hidden', footerTop < viewportHeight - 24);
  }

  updateMenuVisibility();
  window.addEventListener('scroll', updateMenuVisibility, { passive: true });
  window.addEventListener('resize', updateMenuVisibility);
}

window.addEventListener("load", () => {
  updateFloatingMenu();
  hideResults();
  bindSubmitButtons();
  initContinueProgress();
  initBookCarousel();
  initBookDetailModal();
  initAuthorDetailModal();
  initMobileMenu();
  initHomeMenuFooterLimit();
});

/*=================== QUESTÕES =======================*/


let bancoQuestoesAtual = [];
let perguntaAtual = 0;

const bancoQuestoes = {
  marilia: [
    {
      pergunta: "A principal característica árcade presente na obra é:",
      alternativas: [
        "A) pessimismo existencial",
        "B) nacionalismo crítico",
        "C) valorização da vida simples e bucólica",
        "D) denúncia social urbana",
        "E) linguagem rebuscada barroca"
      ],
      correta: 2,
      justificativa: "Característica típica do Arcadismo, com exaltação da natureza e da vida no campo."
    },
    {
      pergunta: "O eu lírico Dirceu representa:",
      alternativas: [
        "A) um guerreiro indígena",
        "B) um pastor idealizado apaixonado por Marília",
        "C) um político republicano",
        "D) um narrador realista e objetivo",
        "E) um herói medieval"
      ],
      correta: 1,
      justificativa: "Dirceu é apresentado como um pastor apaixonado, seguindo a idealização árcade."
    },
    {
      pergunta: "Em relação ao Arcadismo, a obra defende:",
      alternativas: [
        "A) os exageros emocionais",
        "B) o racionalismo e equilíbrio",
        "C) o sofrimento religioso barroco",
        "D) a ruptura com a natureza",
        "E) o experimentalismo moderno"
      ],
      correta: 1,
      justificativa: "O Arcadismo defendia razão, equilíbrio e simplicidade."
    },
    {
      pergunta: "A idealização amorosa em “Marília de Dirceu” ocorre porque:",
      alternativas: [
        "A) Marília é retratada de forma perfeita e harmoniosa",
        "B) o amor é visto como destrutivo",
        "C) Dirceu despreza os sentimentos",
        "D) há foco exclusivo em conflitos políticos",
        "E) o casal vive uma relação violenta"
      ],
      correta: 0,
      justificativa: "A personagem é idealizada como mulher perfeita e delicada."
    },
    {
      pergunta: "A segunda parte da obra apresenta um tom mais melancólico devido:",
      alternativas: [
        "A) ao exílio e prisão de Gonzaga",
        "B) à morte de Marília",
        "C) à independência do Brasil",
        "D) ao abandono da vida no campo",
        "E) à ascensão política de Dirceu"
      ],
      correta: 0,
      justificativa: "A experiência pessoal do autor deixa a segunda parte mais triste e melancólica."
    }
  ],

  memorias: [
    {
      pergunta: "O narrador da obra é caracterizado como:",
      alternativas: [
        "A) observador neutro",
        "B) narrador-personagem ainda vivo",
        "C) defunto-autor",
        "D) herói romântico",
        "E) narrador coletivo"
      ],
      correta: 2,
      justificativa: "Brás Cubas narra a história após sua morte."
    },
    {
      pergunta: "A ironia machadiana serve principalmente para:",
      alternativas: [
        "A) reforçar o sentimentalismo romântico",
        "B) criticar a sociedade e o comportamento humano",
        "C) defender ideais republicanos",
        "D) exaltar a burguesia",
        "E) valorizar a ciência positivista"
      ],
      correta: 1,
      justificativa: "Machado usa ironia para expor hipocrisias sociais."
    },
    {
      pergunta: "O Humanitismo, apresentado por Quincas Borba, é:",
      alternativas: [
        "A) uma filosofia crítica e irônica",
        "B) uma teoria científica comprovada",
        "C) uma defesa da igualdade social",
        "D) um movimento religioso",
        "E) uma doutrina indígena"
      ],
      correta: 0,
      justificativa: "O Humanitismo é uma falsa filosofia criada de forma satírica."
    },
    {
      pergunta: "Brás Cubas pode ser considerado um anti-herói porque:",
      alternativas: [
        "A) dedica a vida ao bem coletivo",
        "B) possui caráter perfeito e exemplar",
        "C) revela egoísmo, vaidade e superficialidade",
        "D) luta contra injustiças sociais",
        "E) morre defendendo a pátria"
      ],
      correta: 2,
      justificativa: "Brás Cubas não possui qualidades heroicas tradicionais."
    },
    {
      pergunta: "A obra rompe com o modelo tradicional de romance ao:",
      alternativas: [
        "A) usar linguagem medieval",
        "B) apresentar capítulos curtos e diálogo com o leitor",
        "C) excluir críticas sociais",
        "D) utilizar apenas descrição objetiva",
        "E) abandonar completamente a ironia"
      ],
      correta: 1,
      justificativa: "A obra rompe com o romance tradicional por sua estrutura inovadora."
    }
  ],

  cancao: [
    {
      pergunta: "A obra aborda principalmente:",
      alternativas: [
        "A) aventuras medievais",
        "B) relações afetivas e vulnerabilidade masculina",
        "C) guerras internacionais",
        "D) mitologia indígena",
        "E) humor político"
      ],
      correta: 1,
      justificativa: "A obra discute emoções, afetos e fragilidades humanas."
    },
    {
      pergunta: "A escrita de Conceição Evaristo é marcada pela:",
      alternativas: [
        "A) objetividade científica",
        "B) “escrevivência”, ligada às experiências sociais e emocionais",
        "C) ausência de sentimentos",
        "D) valorização da aristocracia",
        "E) defesa do colonialismo"
      ],
      correta: 1,
      justificativa: "Conceição Evaristo escreve a partir das vivências sociais."
    },
    {
      pergunta: "No livro, as relações humanas são apresentadas como:",
      alternativas: [
        "A) superficiais e sem impacto emocional",
        "B) complexas e marcadas por desigualdades",
        "C) perfeitas e harmoniosas",
        "D) exclusivamente familiares",
        "E) irrelevantes para a narrativa"
      ],
      correta: 1,
      justificativa: "As relações mostram conflitos emocionais e sociais."
    },
    {
      pergunta: "Um tema recorrente na obra é:",
      alternativas: [
        "A) a glorificação da riqueza",
        "B) o abandono afetivo",
        "C) a expansão marítima",
        "D) a conquista indígena",
        "E) o heroísmo militar"
      ],
      correta: 1,
      justificativa: "O livro aborda carências emocionais e afetivas."
    },
    {
      pergunta: "A narrativa contribui para reflexões sociais porque:",
      alternativas: [
        "A) ignora desigualdades",
        "B) humaniza personagens marginalizados",
        "C) valoriza apenas elites econômicas",
        "D) elimina conflitos sociais",
        "E) critica exclusivamente o passado colonial"
      ],
      correta: 1,
      justificativa: "A narrativa dá voz e profundidade a personagens invisibilizados."
    }
  ],

  iracema: [
    {
      pergunta: "Iracema é considerada uma obra do:",
      alternativas: [
        "A) Realismo",
        "B) Modernismo",
        "C) Romantismo indianista",
        "D) Naturalismo",
        "E) Parnasianismo"
      ],
      correta: 2,
      justificativa: "A obra valoriza o indígena como símbolo nacional."
    },
    {
      pergunta: "A personagem Iracema simboliza:",
      alternativas: [
        "A) a decadência europeia",
        "B) a formação do povo brasileiro",
        "C) a industrialização nacional",
        "D) o racionalismo científico",
        "E) a burguesia urbana"
      ],
      correta: 1,
      justificativa: "Iracema simboliza as origens da identidade brasileira."
    },
    {
      pergunta: "A linguagem da obra é marcada por:",
      alternativas: [
        "A) forte objetividade científica",
        "B) simplicidade jornalística",
        "C) poeticidade e descrições da natureza",
        "D) ausência de figuras de linguagem",
        "E) humor satírico constante"
      ],
      correta: 2,
      justificativa: "José de Alencar utiliza linguagem lírica e descritiva."
    },
    {
      pergunta: "A relação entre Iracema e Martim representa:",
      alternativas: [
        "A) conflito entre regiões brasileiras",
        "B) união entre culturas indígena e europeia",
        "C) crítica à escravidão urbana",
        "D) disputa religiosa medieval",
        "E) rejeição à miscigenação"
      ],
      correta: 1,
      justificativa: "O relacionamento simboliza a miscigenação cultural."
    },
    {
      pergunta: "O filho de Iracema e Martim simboliza:",
      alternativas: [
        "A) o fracasso da colonização",
        "B) o surgimento simbólico do povo cearense/brasileiro",
        "C) o fim da cultura indígena sem mistura cultural",
        "D) a independência política do Brasil",
        "E) a vitória indígena sobre os europeus"
      ],
      correta: 1,
      justificativa: "O filho representa a formação do povo brasileiro."
    }
  ],

  policarpo: [
    {
      pergunta: "O Major Policarpo Quaresma é caracterizado como:",
      alternativas: [
        "A) corrupto e ambicioso",
        "B) patriota idealista",
        "C) indiferente à cultura brasileira",
        "D) pessimista desde o início",
        "E) revolucionário violento"
      ],
      correta: 1,
      justificativa: "Quaresma acredita profundamente no Brasil e em seus valores."
    },
    {
      pergunta: "A proposta de tornar o tupi língua oficial do Brasil demonstra:",
      alternativas: [
        "A) crítica à valorização excessiva da cultura estrangeira",
        "B) defesa da monarquia",
        "C) valorização apenas da elite urbana",
        "D) rejeição da cultura nacional",
        "E) apoio ao imperialismo europeu"
      ],
      correta: 0,
      justificativa: "O tupi simboliza a valorização da cultura nacional."
    },
    {
      pergunta: "O fracasso agrícola de Quaresma evidencia:",
      alternativas: [
        "A) a perfeição da estrutura rural brasileira",
        "B) problemas sociais e burocráticos do país",
        "C) o sucesso da elite política",
        "D) a inexistência de corrupção",
        "E) a superioridade europeia inevitável"
      ],
      correta: 1,
      justificativa: "O fracasso agrícola mostra dificuldades estruturais do Brasil."
    },
    {
      pergunta: "A obra de Lima Barreto apresenta forte crítica:",
      alternativas: [
        "A) ao nacionalismo ingênuo e às injustiças sociais",
        "B) à cultura indígena",
        "C) ao romantismo medieval europeu",
        "D) apenas à vida no campo",
        "E) à ciência moderna exclusivamente"
      ],
      correta: 0,
      justificativa: "Lima Barreto critica os problemas políticos e sociais do país."
    },
    {
      pergunta: "O desfecho do protagonista revela:",
      alternativas: [
        "A) recompensa pelos seus ideais",
        "B) triunfo político nacionalista",
        "C) desilusão diante da realidade brasileira",
        "D) vitória militar contra Floriano Peixoto",
        "E) ascensão econômica e social de Quaresma"
      ],
      correta: 2,
      justificativa: "O final mostra a quebra dos ideais patrióticos de Quaresma."
    }
  ]
};

function buscarQuestoes() {
  document.body.classList.add("questoes-results");

  const obra = document.getElementById("obra").value;
  const banca = document.getElementById("banca").value;
  const tipo = document.getElementById("tipo").value;

  const divQuestoes = document.getElementById("questionsContainer");
  const filterInfo = document.getElementById("filterInfo");

  if (!obra || !banca || !tipo) {
    alert("Selecione todos os filtros!");
    return;
  }

  bancoQuestoesAtual = bancoQuestoes[obra];
  divQuestoes.innerHTML = "";

  document.getElementById("filters").classList.add("hidden");
  document.getElementById("results").classList.remove("hidden");

  const nomeObra = document.getElementById("obra").options[
    document.getElementById("obra").selectedIndex
  ].text;

  filterInfo.innerHTML = `
    <strong>Filtros:</strong><br>
    Obra: ${nomeObra}<br>
    Banca: ${banca}<br>
    Tipo: ${tipo}
  `;

  perguntaAtual = 0;

bancoQuestoesAtual.forEach((q, index) => {
    let alternativasHTML = "";

    q.alternativas.forEach((alt, i) => {
      alternativasHTML += `
        <div class="alternativa">
          <input type="radio" name="q${index}" value="${i}">
          <span id="alt-${index}-${i}">${alt}</span>
          <span class="lapis" onclick="riscar('alt-${index}-${i}')">✏️</span>
        </div>
      `;
    });

divQuestoes.innerHTML += `
  <div class="questao ${index === 0 ? "" : "hidden"}">
    <h3>${q.pergunta}</h3>

    ${alternativasHTML}

    <button onclick="corrigir(${index}, ${q.correta})">
      Enviar Resposta
    </button>

    <button class="proxima" onclick="proximaQuestao(${index})">
      Próxima →
    </button>

    <div id="resultado-${index}" class="resultado"></div>
  </div>
`;
  });
}

function corrigir(index, correta) {
  const resposta = document.querySelector(
    `input[name="q${index}"]:checked`
  );

  const resultado = document.getElementById(`resultado-${index}`);
  const questao = bancoQuestoesAtual[index];
  const alternativaCorreta = questao.alternativas[correta];

  if (!resposta) {
    resultado.innerHTML = "Selecione uma alternativa.";
    resultado.style.color = "orange";
    return;
  }

  if (parseInt(resposta.value) === correta) {
    resultado.innerHTML = `
      ✅ Resposta Correta!<br>
      <strong>Justificativa:</strong> ${questao.justificativa}
    `;
    resultado.style.color = "green";
  } else {
    resultado.innerHTML = `
      ❌ Resposta Errada!<br>
      <strong>Alternativa correta:</strong> ${alternativaCorreta}<br>
      <strong>Justificativa:</strong> ${questao.justificativa}
    `;
    resultado.style.color = "red";
  }
}

function riscar(id) {
  document.getElementById(id).classList.toggle("errada");
}

function proximaQuestao(index) {
  const questoes = document.querySelectorAll(".questao");

  questoes[index].classList.add("hidden");

  if (questoes[index + 1]) {
    questoes[index + 1].classList.remove("hidden");
    perguntaAtual = index + 1;
  } else {
    alert("Você chegou ao final das questões!");
    questoes[index].classList.remove("hidden");
  }
}

function voltarFiltros() {
  document.body.classList.remove("questoes-results");

  document.getElementById("results").classList.add("hidden");
  document.getElementById("filters").classList.remove("hidden");

}/*=========================================== Estante ==================================*/
document.addEventListener("DOMContentLoaded", () => {
  const tabButtons = document.querySelectorAll(".tab-button");
  const sections = {
    reading: document.getElementById("reading"),
    toRead: document.getElementById("to-read"),
    finished: document.getElementById("finished")
  };

  function showSection(sectionId) {
    Object.values(sections).forEach((section) => {
      if (section) section.style.display = section.id === sectionId ? "" : "none";
    });
  }

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.target;
      showSection(target);
      tabButtons.forEach((btn) => btn.classList.toggle("active", btn === button));
    });
  });

  const searchInput = document.querySelector(".search-bar input");
  const searchButton = document.querySelector(".search-bar button");

  if (searchButton && searchInput) {
    searchButton.addEventListener("click", () => {
      const query = searchInput.value.toLowerCase().trim();
      const visibleSection = Object.values(sections).find(
        (section) => section && section.style.display !== "none"
      );

      if (!visibleSection) return;

      const books = visibleSection.querySelectorAll(".book-card");
      let anyMatch = false;

      books.forEach((book) => {
        const titleElement = book.querySelector("h4, span");
        const title = titleElement ? titleElement.textContent.toLowerCase() : "";
        const author = book.querySelector("small")
          ? book.querySelector("small").textContent.toLowerCase()
          : "";

        const matches = !query || title.includes(query) || author.includes(query);
        book.style.display = matches ? "" : "none";
        if (matches) anyMatch = true;
      });

      const noResultsMessage = visibleSection.querySelector(".no-results");
      if (noResultsMessage) {
        noResultsMessage.style.display = anyMatch ? "none" : "";
      }
    });
  }
});

/*==================================== detalhes livro==========================*/
const livros = {
  cancao: {
    titulo: "Canção para ninar menino grande",
    autor: "Conceição Evaristo",
    info: "Literatura Contemporânea • Contos",
    imagem: "img/Cançãoparaninarmeninogrande-sem-fundo-2x.png",
    miniInfo: [
  " Literatura Afro-brasileira",
  " 2018",
  " Contos",
  " Saúde mental",
  " Escrevivência"
],
    repertorios: [
      {
        eixo: "Masculinidade",
        temas: "masculinidade tóxica, saúde mental masculina, machismo estrutural, pressão social sobre os homens",
        relacao: "A obra desconstrói a ideia de que homens não podem demonstrar fragilidade emocional."
      },
      {
        eixo: "Vulnerabilidade emocional",
        temas: "saúde mental, depressão e ansiedade, inteligência emocional, acolhimento psicológico",
        relacao: "O protagonista evidencia dores emocionais frequentemente silenciadas socialmente."
      },
      {
        eixo: "Memória",
        temas: "preservação da memória social, ancestralidade, identidade cultural, memória coletiva",
        relacao: "As experiências passadas interferem na identidade e no comportamento das personagens."
      },
      {
        eixo: "Identidade",
        temas: "construção da identidade, representatividade, pertencimento social, identidade negra",
        relacao: "A obra mostra como fatores sociais e emocionais constroem a identidade humana."
      },
      {
        eixo: "Desigualdade social e racial",
        temas: "racismo estrutural, desigualdade social, exclusão social, pobreza",
        relacao: "Conceição Evaristo evidencia dificuldades enfrentadas pela população negra e periférica."
      },
      {
        eixo: "Solidão",
        temas: "isolamento social, solidão contemporânea, saúde mental, relações superficiais",
        relacao: "O protagonista enfrenta sentimentos profundos de vazio e isolamento."
      },
      {
        eixo: "Abandono afetivo",
        temas: "abandono parental, impactos emocionais na infância, estrutura familiar, negligência afetiva",
        relacao: "A ausência de acolhimento emocional influencia diretamente a vida do protagonista."
      },
      {
        eixo: "Crítica social",
        temas: "desigualdade, invisibilidade social, preconceito, violência estrutural",
        relacao: "A autora denuncia problemas sociais que atingem populações marginalizadas."
      },
      {
        eixo: "Humanização",
        temas: "empatia, preconceito, direitos humanos, invisibilidade social",
        relacao: "A obra humaniza personagens frequentemente estereotipados pela sociedade."
      },
      {
        eixo: "Escrevivência",
        temas: "literatura como resistência, voz das minorias, representatividade negra, memória social",
        relacao: "A escrevivência transforma experiências reais em denúncia e resistência social."
      },
      {
        eixo: "Subjetividade emocional",
        temas: "saúde emocional, inteligência emocional, repressão de sentimentos, juventude e emoções",
        relacao: "A narrativa explora sentimentos internos e conflitos emocionais profundos."
      }
    ]
  }, 
  memorias: {
  titulo: "Memórias Póstumas de Brás Cubas",
  autor: "Machado de Assis",
  info: "Realismo • Romance",
  imagem: "img/MemóriasPóstumasdeBrásCubas.jpg",
  miniInfo: [
  " Realismo",
  " 1881",
  " Romance",
  " Psicologia humana",
  " Ironia"
],

  repertorios: [
    {
      eixo: "Crítica social",
      temas: "desigualdade social, elitismo no Brasil, exclusão social, privilégios sociais, invisibilidade das classes pobres",
      relacao: "Machado critica uma elite preocupada apenas consigo mesma, ignorando os problemas sociais."
    },

    {
      eixo: "Pessimismo",
      temas: "crise emocional dos jovens, ansiedade e depressão, desesperança social, violência urbana, futuro da juventude",
      relacao: "O pessimismo da obra dialoga com sentimentos de insegurança e frustração atuais."
    },

    {
      eixo: "Egoísmo humano",
      temas: "individualismo, falta de empatia, consumismo, negligência social, competitividade excessiva",
      relacao: "Brás Cubas representa o indivíduo que prioriza interesses próprios acima do coletivo."
    },

    {
      eixo: "Hipocrisia da elite",
      temas: "desigualdade econômica, corrupção, privilégios sociais, meritocracia, exclusão social",
      relacao: "A elite da obra mantém aparências morais enquanto perpetua desigualdades."
    },

    {
      eixo: "Subjetividade psicológica",
      temas: "saúde mental, emoções humanas, identidade pessoal, pressão psicológica, autoconhecimento",
      relacao: "A análise psicológica de Machado ajuda a discutir a complexidade emocional humana."
    },

    {
      eixo: "Relativização moral",
      temas: "ética na sociedade, corrupção, fake news, banalização da violência, limites morais",
      relacao: "Machado mostra personagens que justificam atitudes antiéticas conforme seus interesses."
    },

    {
      eixo: "Crítica ao cientificismo",
      temas: "uso irresponsável da ciência, negacionismo científico, ética científica, inteligência artificial, manipulação genética",
      relacao: "O Humanitismo ironiza o uso da ciência para justificar absurdos sociais."
    },

    {
      eixo: "Existência e morte",
      temas: "valorização da vida, saúde emocional, sentido da existência, envelhecimento, sofrimento humano",
      relacao: "O narrador defunto permite reflexões sobre a brevidade da vida e as ambições humanas."
    }
  ]
},
marilia: {
  titulo: "Marília de Dirceu",
  autor: "Tomás Antônio Gonzaga",
  info: "Arcadismo • Poesia",
  imagem: "img/MaríliadeDirceu.jpg",

  miniInfo: [
    " Arcadismo",
    " 1792",
    " Poesia lírica",
    " Bucolismo",
    " Idealização amorosa"
  ],

  repertorios: [

    {
      eixo: "Arcadismo",
      temas: "saúde mental na sociedade contemporânea, excesso de produtividade, consumismo, qualidade de vida, equilíbrio entre trabalho e vida pessoal",
      relacao: "O Arcadismo defendia uma vida equilibrada e simples, contrastando com a sociedade atual marcada por pressões, ansiedade e excesso de consumo."
    },

    {
      eixo: "Bucolismo",
      temas: "sustentabilidade, preservação ambiental, urbanização excessiva, crise climática, saúde mental e natureza",
      relacao: "O bucolismo pode servir para discutir o afastamento do ser humano da natureza e seus impactos sociais e emocionais."
    },

    {
      eixo: "Idealização amorosa",
      temas: "relacionamentos tóxicos, influência das redes sociais nos relacionamentos, padrões irreais de amor, construção emocional dos jovens, frustrações afetivas",
      relacao: "A idealização de Marília pode ser associada às expectativas irreais criadas atualmente sobre o amor perfeito."
    },

    {
      eixo: "Subjetividade sentimental",
      temas: "saúde emocional, depressão e ansiedade, masculinidade emocional, repressão dos sentimentos, empatia",
      relacao: "Os sentimentos expressos por Dirceu podem ajudar na discussão sobre a importância de reconhecer emoções."
    },

    {
      eixo: "Melancolia / Pré-Romantismo",
      temas: "solidão contemporânea, sofrimento psicológico, frustrações sociais, juventude e saúde mental, isolamento emocional",
      relacao: "A melancolia do eu lírico pode ser comparada aos sentimentos de vazio e angústia presentes atualmente."
    }

  ]
},
iracema: {
  titulo: "Iracema",
  autor: "José de Alencar",
  info: "Romantismo • Romance",
  imagem: "img/Iracema.jpg",

  miniInfo: [
    " Romantismo",
    " 1865",
    " Romance indianista",
    " Natureza idealizada",
    " Cultura indígena" 
  ],

  repertorios: [

    {
      eixo: "Nacionalismo",
      temas: "identidade cultural brasileira, valorização da cultura nacional, globalização, preservação cultural, patriotismo",
      relacao: "A obra busca construir uma identidade nacional valorizando elementos brasileiros."
    },

    {
      eixo: "Indianismo",
      temas: "representatividade indígena, invisibilidade dos povos indígenas, valorização cultural indígena, preconceito contra povos originários, preservação das culturas tradicionais",
      relacao: "O indianismo transforma o indígena em símbolo nacional, embora de forma idealizada."
    },

    {
      eixo: "Identidade nacional",
      temas: "diversidade cultural, patrimônio cultural, construção da identidade brasileira, multiculturalismo, pertencimento social",
      relacao: "A narrativa procura explicar simbolicamente a origem da identidade brasileira."
    },

    {
      eixo: "Miscigenação",
      temas: "diversidade étnica, racismo estrutural, preconceito racial, convivência multicultural, formação social brasileira",
      relacao: "A união entre Iracema e Martim simboliza a formação miscigenada do povo brasileiro."
    },

    {
      eixo: "Formação do povo brasileiro",
      temas: "desigualdade histórica, diversidade cultural, herança colonial, pluralidade social, identidade brasileira",
      relacao: "A obra simboliza o nascimento cultural do Brasil a partir do encontro entre diferentes povos."
    },

    {
      eixo: "Natureza idealizada",
      temas: "preservação ambiental, sustentabilidade, desmatamento, crise climática, relação entre homem e natureza",
      relacao: "A natureza é valorizada como elemento essencial da vida e da identidade nacional."
    },

    {
      eixo: "Colonização",
      temas: "impactos da colonização, apagamento cultural, desigualdade social, violência histórica, exploração de povos originários",
      relacao: "A obra evidencia o contato entre culturas indígenas e europeias durante a colonização."
    },

    {
      eixo: "Espiritualidade indígena",
      temas: "intolerância religiosa, respeito à diversidade cultural, valorização das tradições indígenas, liberdade religiosa, ancestralidade",
      relacao: "A narrativa valoriza crenças e espiritualidades indígenas frequentemente marginalizadas."
    },

    {
      eixo: "Conflito cultural",
      temas: "choque cultural, globalização, intolerância cultural, diversidade social, inclusão social",
      relacao: "O encontro entre indígenas e europeus gera conflitos culturais e transformações identitárias."
    }

  ]
},
policarpo: {
  titulo: "Triste fim de Policarpo Quaresma",
  autor: "Lima Barreto",
  info: "Pré-Modernismo • Romance",
  imagem: "img/TristefimdePolicarpoQuaresma.jpg",

  miniInfo: [
    " Pré-Modernismo",
    " 1915",
    " Romance social",
    " Nacionalismo crítico",
    " Crítica política"
  ],

  repertorios: [

    {
      eixo: "Nacionalismo crítico",
      temas: "patriotismo no Brasil, identidade nacional, problemas estruturais brasileiros, valorização da cultura nacional, cidadania",
      relacao: "Lima Barreto critica um patriotismo idealizado que ignora os problemas reais do país."
    },

    {
      eixo: "Crítica social",
      temas: "desigualdade social, pobreza, exclusão social, violência estrutural, falta de acesso a direitos básicos",
      relacao: "A obra denuncia injustiças e problemas estruturais do Brasil republicano."
    },

    {
      eixo: "Crítica política",
      temas: "corrupção, autoritarismo, descrença política, democracia, abuso de poder",
      relacao: "O governo retratado por Lima Barreto é marcado por repressão e violência política."
    },

    {
      eixo: "Patriotismo ingênuo",
      temas: "fake news e manipulação política, alienação social, nacionalismo extremista, construção da cidadania, educação crítica",
      relacao: "Policarpo acredita cegamente no Brasil idealizado, sem perceber os problemas concretos."
    },

    {
      eixo: "Identidade nacional",
      temas: "cultura brasileira, valorização cultural, diversidade nacional, pertencimento social, influência estrangeira",
      relacao: "A obra debate o que realmente representa a identidade brasileira."
    },

    {
      eixo: "Fracasso dos ideais",
      temas: "frustração social, juventude e desesperança, dificuldades sociais, crise de expectativas, desmotivação política",
      relacao: "Os projetos fracassados de Quaresma simbolizam o choque entre sonho e realidade."
    },

    {
      eixo: "Exclusão social",
      temas: "desigualdade, preconceito, invisibilidade social, marginalização, exclusão econômica",
      relacao: "Quaresma sofre rejeição social por suas ideias e comportamentos."
    },

    {
      eixo: "Burocracia",
      temas: "ineficiência estatal, acesso a direitos, administração pública, lentidão institucional, dificuldades no setor público",
      relacao: "A burocracia impede o sucesso dos projetos do protagonista."
    },

    {
      eixo: "Marginalização",
      temas: "preconceito social, exclusão de minorias, invisibilidade social, intolerância, discriminação",
      relacao: "Quaresma é tratado como estranho e afastado da convivência social."
    },

    {
      eixo: "Loucura",
      temas: "saúde mental, manicômios e exclusão, preconceito psicológico, tratamento psiquiátrico, normalidade social",
      relacao: "A obra questiona quem define o que é “loucura”."
    },

    {
      eixo: "Desilusão",
      temas: "desesperança social, descrença política, frustração coletiva, crise social, juventude e futuro",
      relacao: "O protagonista perde suas ilusões diante da realidade brasileira."
    },

    {
      eixo: "Pessimismo social",
      temas: "violência, desigualdade, crise política, insegurança social, futuro da sociedade",
      relacao: "A obra apresenta uma visão pessimista sobre as possibilidades de mudança social."
    }

  ]
},
};

const params = new URLSearchParams(window.location.search);
const livroSelecionado = params.get("livro");
const livro = livros[livroSelecionado];

if (livro) {

  document.getElementById("livroTitulo").textContent = livro.titulo;
  document.getElementById("livroAutor").textContent = livro.autor;
  document.getElementById("livroInfo").textContent = livro.info;

  const imagem = document.getElementById("livroImagem");
  imagem.src = livro.imagem;
  imagem.alt = livro.titulo;

  // MINI INFOS
  const miniInfo = document.getElementById("miniInfo");
  miniInfo.innerHTML = "";

  livro.miniInfo.forEach(info => {
    miniInfo.innerHTML += `<span>${info}</span>`;
  });

  // REPERTÓRIOS
  const lista = document.getElementById("listaRepertorios");
  lista.innerHTML = "";

  livro.repertorios.forEach(item => {
    lista.innerHTML += `
      <div class="card-repertorio">
        <h3>${item.eixo}</h3>
        <p><strong>Temas de redação:</strong> ${item.temas}</p>
        <p><strong>Como relacionar:</strong> ${item.relacao}</p>
      </div>
    `;
  });

}
/* ============================= Vestibulares ============================== */ 
const vestibulares = {
  unicamp: {
    logo: "img/unicamp.jpg",
    titulo: "UNICAMP",
    subtitulo: "Universidade Estadual de Campinas",
    datas: "1ª fase: outubro<br>2ª fase: novembro",
    modalidade: "Vestibular tradicional",
    local: "Campinas – SP",
    sobre: "A UNICAMP valoriza leitura crítica, interpretação, repertório literário e abordagem interdisciplinar.",
    livros: [
      ["A vida não é útil", "Ailton Krenak", "img/A vida não é útil.png"],
      ["Prosas seguidas de odes mínimas", "José Paulo Paes", "img/Prosas seguidas de odes mínimas.png"],
      ["Morangos mofados", "Caio Fernando Abreu", "img/Morangos mofado.png"],
      ["Vida e morte de M. J. Gonzaga de Sá", "Lima Barreto", "img/Vida e morte de M. J. Gonzaga de Sá.png"],
      ["No seu pescoço", "Chimamanda Ngozi Adichie", "img/No seu pescoço.png"],
      ["Olhos d’água", "Conceição Evaristo", "img/Olhos d’água.png"],
      ["Memórias Póstumas de Brás Cubas", "Machado de Assis", "img/Memórias Póstumas de Brás Cubas.jpg"],
      ["Canções escolhidas", "Paulo César Pinheiro", "img/Canções escolhidas.png"],
      ["Os funerais da Mamãe Grande", "Gabriel García Márquez", "img/Os funerais da Mamãe Grande.png"]
    ]
  },

  fuvest: {
    logo: "img/fuvest.jpg",
    titulo: "FUVEST",
    subtitulo: "Fundação Universitária para o Vestibular",
    datas: "1ª fase: novembro<br>2ª fase: dezembro",
    modalidade: "Vestibular da USP",
    local: "São Paulo – SP",
    sobre: "A FUVEST cobra leitura aprofundada, interpretação literária e domínio das obras obrigatórias.",
    livros: [
      ["Opúsculo Humanitário", "Nísia Floresta", "img/Opúsculo Humanitário.png"],
      ["Nebulosas", "Narcisa Amália", "img/Nebulosas.png"],
      ["Memórias de Martha", "Julia Lopes de Almeida", "img/Memórias de Martha.png"],
      ["Caminho de pedras", "Rachel de Queiroz", "img/Caminho de pedras.png"],
      ["A paixão segundo G. H.", "Clarice Lispector", "img/A paixão segundo G. H.png"],
      ["Geografia", "Sophia de Mello Breyner Andresen", "img/Geografia.png"],
      ["Balada de amor ao vento", "Paulina Chiziane", "img/Balada de amor ao vento.png"],
      ["Canção para ninar menino grande", "Conceição Evaristo", "img/Canção para ninar menino grande.png"],
      ["A visão das plantas", "Djaimilia Pereira de Almeida", "img/A visão das plantas.png"]
    ]
  },

  enem: {
    logo: "img/enem.jpg",
    titulo: "ENEM",
    subtitulo: "Exame Nacional do Ensino Médio",
    datas: "Prova: 8 e 15 de novembro de 2026<br>Resultado: previsto para janeiro de 2027",
    modalidade: "Vestibular tradicional",
    local: "Brasil",
    sobre: "O Exame Nacional do Ensino Médio é a principal porta de entrada para universidades públicas e privadas do Brasil. A prova avalia interpretação de texto, conhecimentos gerais e redação, além de ser usada em programas como Sisu, Prouni e Fies.",
    livros: [
      ["Vidas Secas", "Graciliano Ramos", "img/Vidas Secas.png"],
      ["Dom Casmurro", "Machado de Assis", "img/Dom Casmurro.png"],
      ["Capitães da Areia", "Jorge Amado", "img/Capitães da Areia.png"],
      ["A Hora da Estrela: O irmão alemão", "Clarice Lispector", "img/A Hora da Estrela.png"],
      ["Quarto de Despejo", "Carolina Maria de Jesus", "img/Quarto de Despejo.png"],
      ["1984", "George Orwell", "img/1984.png"],
      ["O Cortiço", "Aluísio Azevedo", "img/O Cortiço.png"]
    ]
  }
};

function abrirVestibular(event, tipo) {
  event.preventDefault();

  const dados = vestibulares[tipo];

  document.getElementById("modalLogo").src = dados.logo;
  document.getElementById("modalLogo").alt = dados.titulo;

  document.getElementById("modalTitulo").textContent = dados.titulo;
  document.getElementById("modalSubtitulo").textContent = dados.subtitulo;
  document.getElementById("modalDatas").innerHTML = dados.datas;
  document.getElementById("modalModalidade").innerHTML = dados.modalidade;
  document.getElementById("modalLocal").innerHTML = dados.local;
  document.getElementById("modalSobre").innerHTML = dados.sobre;

  const livros = document.getElementById("modalLivros");
  livros.innerHTML = "";

dados.livros.forEach((livro) => {
  livros.innerHTML += `
    <div class="livro-card-modal">
      <div
        class="livro-capa-fake"
        style="background-image: url('${livro[2]}');">
      </div>
      <strong>${livro[0]}</strong>
      <span>${livro[1]}</span>
    </div>
  `;
});

  document.getElementById("vestibularModal").classList.add("open");
}

function fecharVestibular() {
  document.getElementById("vestibularModal").classList.remove("open");
}
