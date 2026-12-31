// Página Cursos e Treinamentos: pop-ups acessíveis e formulário encaminhado ao WhatsApp.
(() => {
  const dialog = document.querySelector('#course-dialog');
  const title = document.querySelector('#course-dialog-title');
  const kicker = document.querySelector('#course-dialog-kicker');
  const description = document.querySelector('#course-dialog-description');
  const points = document.querySelector('#course-dialog-points');
  const pageLink = document.querySelector('#course-dialog-page');
  const closeButton = dialog?.querySelector('.dialog-close');
  const quoteButton = document.querySelector('#course-dialog-quote');
  const trainingSelect = document.querySelector('#courses-budget-form select[name="treinamento"]');
  const form = document.querySelector('#courses-budget-form');

  const courses = {
    resgate: {
      kicker: 'NBR 16710 · RESGATE TÉCNICO INDUSTRIAL',
      title: 'Resgate técnico industrial',
      description: 'Preparação de equipes para cenários de emergência, acesso técnico e operações de resgate. O programa deve considerar o cenário, a atividade e o nível de capacitação necessário.',
      points: [
        'Aplicações, referências técnicas e metodologia são detalhadas na página específica.',
        'Níveis, pré-requisitos, carga horária e atividades práticas dependem do escopo confirmado.',
        'A proposta considera a necessidade e as condições da operação.'
      ],
      href: '/limitefogo/resgate-tecnico-industrial/',
      select: 'Resgate Técnico Industrial — NBR 16710'
    },
    nr33: {
      kicker: 'NR-33 · ESPAÇOS CONFINADOS',
      title: 'Treinamento NR-33',
      description: 'Capacitação relacionada à segurança em espaços confinados, considerando funções, riscos, procedimentos de entrada e resposta a situações de emergência.',
      points: [
        'A página técnica diferencia os conteúdos relacionados a trabalhador autorizado, vigia e supervisor de entrada.',
        'Carga horária, conteúdo e periodicidade dependem da função e dos requisitos normativos aplicáveis.',
        'A organização deve avaliar os riscos e manter os controles exigidos para a atividade.'
      ],
      href: '/limitefogo/treinamento-nr-33/',
      select: 'NR-33 — Espaços Confinados'
    },
    nr35: {
      kicker: 'NR-35 · TRABALHO EM ALTURA',
      title: 'Treinamento NR-35',
      description: 'Formação para trabalhadores que executam atividades com risco de queda, com conteúdo e práticas definidos conforme as tarefas e os requisitos aplicáveis.',
      points: [
        'A página específica apresenta aplicações, organização do treinamento e atividades previstas.',
        'Carga horária, conteúdo e critérios variam conforme a situação e a norma vigente.',
        'A capacitação não substitui análise de risco, autorização, aptidão ou os controles da organização.'
      ],
      href: '/limitefogo/treinamento-nr-35/',
      select: 'NR-35 — Trabalho em Altura'
    },
    mineracao: {
      kicker: 'OPERAÇÕES DO SETOR MINERAL',
      title: 'Treinamentos para mineração',
      description: 'Capacitações relacionadas às rotinas, aos riscos e às necessidades de equipes que atuam no setor mineral.',
      points: [
        'A programação pode envolver diferentes frentes de segurança conforme a atividade e a função.',
        'O conteúdo deve observar os requisitos aplicáveis à operação e aos trabalhadores envolvidos.',
        'A página técnica explica a abordagem e os limites de cada responsabilidade.'
      ],
      href: '/limitefogo/treinamentos-para-mineracao/',
      select: 'Treinamentos para Mineração'
    },
    incompany: {
      kicker: 'CAPACITAÇÃO CORPORATIVA · IN COMPANY / IN LOCO',
      title: 'Treinamentos in company e in loco',
      description: 'Organização de capacitações para uma empresa ou grupo específico, com possibilidade de execução nas instalações do contratante quando o local e o escopo forem adequados.',
      points: [
        'A modalidade, o local e a logística são definidos conforme o treinamento.',
        'Estrutura, equipamentos, acesso e responsabilidades precisam ser alinhados previamente.',
        'A proposta pode reunir diferentes especialidades, conforme a demanda.'
      ],
      href: '/limitefogo/treinamentos-in-company/',
      select: 'Treinamento In Company / In Loco'
    },
    socorros: {
      kicker: 'PRIMEIROS SOCORROS · LEI LUCAS',
      title: 'Primeiros socorros e Lei Lucas',
      description: 'Capacitação voltada a escolas, instituições e equipes que precisam desenvolver conhecimentos para o reconhecimento e a resposta inicial em situações de emergência.',
      points: [
        'A página específica contextualiza a Lei nº 13.722/2018 e o público relacionado.',
        'Conteúdo, duração, formato e documentação devem ser confirmados conforme o programa.',
        'A capacitação não substitui os serviços de emergência nem os protocolos institucionais.'
      ],
      href: '/limitefogo/primeiros-socorros/',
      select: 'Primeiros Socorros / Lei Lucas'
    },
    respiratoria: {
      kicker: 'SEGURANÇA OCUPACIONAL · PROTEÇÃO RESPIRATÓRIA',
      title: 'Proteção respiratória',
      description: 'Orientações e capacitação sobre riscos respiratórios, respiradores, filtros, uso, conservação, limitações e cuidados relacionados à proteção respiratória.',
      points: [
        'A página técnica diferencia treinamento, seleção de equipamentos e gestão do Programa de Proteção Respiratória.',
        'Ensaios formais, avaliações e serviços específicos não são presumidos como parte do treinamento.',
        'O escopo depende dos riscos, dos equipamentos e das necessidades da organização.'
      ],
      href: '/limitefogo/protecao-respiratoria/',
      select: 'Proteção Respiratória'
    }
  };

  const closeDialog = () => {
    if (dialog?.open) dialog.close();
  };

  document.querySelectorAll('[data-open-course]').forEach((button) => {
    button.addEventListener('click', () => {
      const item = courses[button.dataset.openCourse];
      if (!item || !dialog) return;
      kicker.textContent = item.kicker;
      title.textContent = item.title;
      description.textContent = item.description;
      points.replaceChildren();
      item.points.forEach((point) => {
        const li = document.createElement('li');
        li.textContent = point;
        points.append(li);
      });
      pageLink.href = item.href;
      quoteButton.dataset.courseValue = item.select;
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    });
  });

  closeButton?.addEventListener('click', closeDialog);
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });

  quoteButton?.addEventListener('click', () => {
    const value = quoteButton.dataset.courseValue || '';
    if (trainingSelect) trainingSelect.value = value;
    closeDialog();
    document.querySelector('#orcamento')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => form?.querySelector('[name="nome"]')?.focus({ preventScroll: true }), 450);
  });

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const value = (name) => String(data.get(name) || '').trim();
    const message = [
      'Olá! Vim pela página Cursos e Treinamentos do site da Limit é Fogo e gostaria de solicitar uma proposta.',
      '',
      `Nome: ${value('nome')}`,
      `Empresa / instituição: ${value('empresa') || 'Não informado'}`,
      `Telefone / WhatsApp: ${value('telefone')}`,
      `Treinamento desejado: ${value('treinamento')}`,
      `Cidade: ${value('cidade')}`,
      `Quantidade de participantes: ${value('participantes') || 'Não informado'}`,
      `Modalidade: ${value('modalidade') || 'A definir'}`,
      `Período desejado: ${value('periodo') || 'A combinar'}`,
      `Informações adicionais: ${value('observacoes') || 'Não informado'}`
    ];
    const url = `https://wa.me/5531988310690?text=${encodeURIComponent(message.join('\n'))}`;
    const opened = window.open(url, '_blank');
    if (opened) opened.opener = null;
    else window.location.assign(url);
  });
})();
