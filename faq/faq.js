
(() => {
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        const specialtyMenu = mainNav.querySelector('.nav-specialties');
        if (specialtyMenu) specialtyMenu.open = false;
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menu');
      });
    });
  }

  const search = document.querySelector('#faq-search');
  const clear = document.querySelector('#faq-clear');
  const noResults = document.querySelector('#faq-no-results');
  const categories = [...document.querySelectorAll('.faq-category')];

  // Acordeão externo: uma categoria por vez quando não há pesquisa ativa.
  categories.forEach((category) => {
    category.addEventListener('toggle', () => {
      const searching = Boolean(search && search.value.trim());
      if (category.open && !searching) {
        categories.forEach((other) => { if (other !== category) other.open = false; });
      }
    });
  });

  // Acordeão interno: uma pergunta aberta por categoria.
  document.querySelectorAll('.faq-question-list').forEach((list) => {
    const questions = [...list.querySelectorAll('.faq-question')];
    questions.forEach((question) => {
      question.addEventListener('toggle', () => {
        if (question.open) questions.forEach((other) => { if (other !== question) other.open = false; });
      });
    });
  });

  function filterFaq() {
    const term = (search?.value || '').trim().toLocaleLowerCase('pt-BR');
    let visibleQuestions = 0;

    categories.forEach((category, index) => {
      const questions = [...category.querySelectorAll('.faq-question')];
      let categoryMatches = 0;

      questions.forEach((question) => {
        const matches = !term || question.textContent.toLocaleLowerCase('pt-BR').includes(term);
        question.hidden = !matches;
        if (matches) {
          categoryMatches += 1;
          visibleQuestions += 1;
        } else {
          question.open = false;
        }
      });

      category.hidden = categoryMatches === 0;
      if (term) {
        category.open = categoryMatches > 0;
      } else {
        category.open = index === 0;
        questions.forEach((question) => { question.open = false; });
      }
    });

    if (noResults) noResults.hidden = visibleQuestions > 0;
  }

  if (search) search.addEventListener('input', filterFaq);
  if (clear && search) {
    clear.addEventListener('click', () => {
      search.value = '';
      filterFaq();
      search.focus();
    });
  }

  // Botão flutuante: recolhe durante a rolagem e reaparece quando ela termina.
  const floatingWhatsApp = document.querySelector('.home-floating-whatsapp');
  let scrollStopTimer;
  if (floatingWhatsApp) {
    window.addEventListener('scroll', () => {
      floatingWhatsApp.classList.add('is-scrolling');
      window.clearTimeout(scrollStopTimer);
      scrollStopTimer = window.setTimeout(() => floatingWhatsApp.classList.remove('is-scrolling'), 260);
    }, { passive: true });
  }

  // A navegação por assunto limpa a busca e abre a categoria selecionada.
  document.querySelectorAll('.faq-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      if (search && search.value) {
        search.value = '';
        filterFaq();
      }
      const id = chip.getAttribute('href')?.slice(1);
      const category = id ? document.getElementById(id) : null;
      if (category) {
        categories.forEach((other) => { if (other !== category) other.open = false; });
        category.open = true;
      }
    });
  });
})();
