// Animações de entrada progressiva, com fallback para navegadores sem IntersectionObserver.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Menu responsivo.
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

// Expressão rotativa do Hero. A frase principal e o conteúdo SEO permanecem no HTML.
const heroRotator = document.querySelector('.hero-rotator');
const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (heroRotator && !reduceMotion) {
  const words = (heroRotator.dataset.words || '').split('|').map((word) => word.trim()).filter(Boolean);
  if (words.length > 1) {
    let currentWord = 0;
    window.setInterval(() => {
      heroRotator.classList.add('is-changing');
      window.setTimeout(() => {
        currentWord = (currentWord + 1) % words.length;
        heroRotator.textContent = words[currentWord];
        heroRotator.classList.remove('is-changing');
      }, 240);
    }, 3000);
  }
}

// Accordion de públicos: mantém apenas um grupo aberto por vez.
const audienceDetails = [...document.querySelectorAll('.audience-accordion details')];
audienceDetails.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (item.open) audienceDetails.forEach((other) => { if (other !== item) other.open = false; });
  });
});

// Movimento contínuo e pausável da composição de fotografias.
const audienceCollage = document.querySelector('#audience-collage');
const audienceMotionToggle = document.querySelector('.audience-motion-toggle');
if (audienceCollage && audienceMotionToggle) {
  audienceMotionToggle.addEventListener('click', () => {
    const paused = audienceCollage.classList.toggle('is-paused');
    audienceMotionToggle.setAttribute('aria-pressed', String(paused));
    audienceMotionToggle.textContent = paused ? 'Retomar movimento' : 'Pausar movimento';
  });
}

// Formulário: abre o WhatsApp com os dados preenchidos, sem armazenar informações no site.
const budgetForm = document.querySelector('#home-budget-form');
if (budgetForm) {
  budgetForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!budgetForm.reportValidity()) return;
    const formData = new FormData(budgetForm);
    const value = (name) => String(formData.get(name) || '').trim();
    const lines = [
      'Olá! Vim pelo site da Limit é Fogo e gostaria de solicitar um orçamento de treinamento.',
      '',
      `Nome: ${value('nome')}`,
      `Empresa / instituição: ${value('empresa') || 'Não informado'}`,
      `Telefone / WhatsApp: ${value('telefone')}`,
      `Treinamento desejado: ${value('treinamento')}`,
      `Cidade: ${value('cidade')}`,
      `Quantidade de participantes: ${value('participantes') || 'Não informado'}`,
      `Período desejado: ${value('periodo') || 'A combinar'}`,
      `Informações adicionais: ${value('observacoes') || 'Não informado'}`
    ];
    const url = `https://wa.me/5531988310690?text=${encodeURIComponent(lines.join('\n'))}`;
    const opened = window.open(url, '_blank');
    if (opened) opened.opener = null;
    else window.location.assign(url);
  });
}

// Botão flutuante do WhatsApp: some durante a rolagem e reaparece quando ela termina.
const floatingWhatsApp = document.querySelector('.home-floating-whatsapp');
let scrollStopTimer;
if (floatingWhatsApp) {
  window.addEventListener('scroll', () => {
    floatingWhatsApp.classList.add('is-scrolling');
    window.clearTimeout(scrollStopTimer);
    scrollStopTimer = window.setTimeout(() => floatingWhatsApp.classList.remove('is-scrolling'), 260);
  }, { passive: true });
}

// FAQ: uma resposta aberta por vez.
const faqItems = [...document.querySelectorAll('.faq-list details')];
faqItems.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (item.open) faqItems.forEach((other) => { if (other !== item) other.open = false; });
  });
});
