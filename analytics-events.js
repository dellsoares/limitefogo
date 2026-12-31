/*
 * Limit é Fogo — eventos de conversão preparados para Google Tag Manager / GA4.
 * Este arquivo NÃO instala GTM/GA4 e NÃO transmite dados sozinho.
 * Após adicionar o container GTM autorizado, os eventos abaixo poderão ser mapeados no GA4.
 * Nenhum nome, telefone, e-mail, mensagem ou outro dado pessoal é enviado nos parâmetros.
 */
(() => {
  window.dataLayer = window.dataLayer || [];
  const emit = (event, params = {}) => {
    window.dataLayer.push({ event, page_path: window.location.pathname, ...params });
  };
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (/wa\.me|api\.whatsapp\.com/i.test(href)) {
      emit('whatsapp_click', { link_text: (link.innerText || link.getAttribute('aria-label') || 'WhatsApp').trim().slice(0,80) });
    } else if (/^tel:/i.test(href)) {
      emit('phone_click', { link_text: (link.innerText || 'Telefone').trim().slice(0,80) });
    } else if (href.includes('#orcamento') || href.includes('#contato')) {
      emit('quote_cta_click', { link_text: (link.innerText || 'Solicitar orçamento').trim().slice(0,80) });
    }
  }, { passive: true });
  document.addEventListener('submit', (event) => {
    const form = event.target.closest('form');
    if (!form) return;
    emit('lead_form_submit', {
      form_id: form.id || 'form-sem-id',
      form_name: form.getAttribute('name') || form.id || 'formulario-de-orcamento'
    });
  }, true);
})();
