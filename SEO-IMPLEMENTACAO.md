# SEO técnico, SERP e visibilidade em IA — Limit é Fogo

Data do pacote: 31/12/2026  
Domínio canônico: https://limit.ind.br/  
Versão: pacote final com SEO técnico reforçado

## O que foi implementado
- `robots.txt` com liberação de rastreamento público e referência ao sitemap. Inclui regras explícitas para Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, GPTBot, ClaudeBot e PerplexityBot.
- `sitemap.xml` com as 11 páginas canônicas e imagens representativas por página usando a extensão de imagem do protocolo de sitemap.
- `llms.txt` como índice conciso de identidade, páginas e regras de precisão.
- `llms-full.txt` com contexto institucional, resumo de serviços, cobertura regional e orientações para evitar afirmações não confirmadas. Esses arquivos são uma convenção emergente de contexto para sistemas de IA; não são um fator de ranking garantido do Google.
- Metadados de título, descrição, canonical, Open Graph e Twitter revisados e padronizados.
- JSON-LD normalizado: entidade local da empresa com identificador estável, WebSite, WebPage, Service, BreadcrumbList, CollectionPage/ItemList e FAQPage quando há conteúdo correspondente.
- Dados de identidade empresarial padronizados: nome, razão social, CNPJ, telefone, endereço, área regional e LinkedIn institucional, com referências cruzadas pelo mesmo `@id`.
- Imagens com dimensões intrínsecas, `alt` descritivo, carregamento lazy abaixo da dobra, `decoding=async` e preload da imagem principal.
- Imagem original do Hero da Home restaurada: Jônatas carregando um cão durante a operação de resgate, com crédito “Foto: Douglas Magno/AFP”. A imagem está no preload, no HTML, no JSON-LD e no sitemap de imagens.
- Imagem social exclusiva para FAQ, favicon, Apple Touch Icon e Web Manifest.
- Camada de eventos preparada para GTM/GA4 (`whatsapp_click`, `phone_click`, `quote_cta_click`, `lead_form_submit`), sem coletar dados pessoais.

## Limites e dependências externas
- O arquivo `analytics-events.js` prepara eventos no `dataLayer`, mas não instala nem transmite dados por GA4. Para ativar a mensuração, é necessário inserir o ID autorizado do Google Tag Manager ou GA4 e validar os eventos no Tag Assistant/DebugView.
- A propriedade do Google Search Console precisa estar verificada. Depois da publicação, enviar `https://limit.ind.br/sitemap.xml` e inspecionar as 11 URLs. Não é possível solicitar indexação ou confirmar cobertura sem acesso à propriedade.
- O Perfil da Empresa no Google deve ser conferido no painel do proprietário: NAP, categoria, serviços, área de atendimento, fotos, horários, link e avaliações. O schema não substitui a gestão do perfil.
- O domínio público consultado em 31/12/2026 ainda retornava a versão anterior do site. O pacote deste diretório é uma preparação para implantação; só depois do upload será possível verificar o HTML servido, códigos HTTP, rastreamento e indexação da nova versão.
- Dados estruturados ajudam os mecanismos a compreender entidades e páginas, mas não garantem rich results nem posições. O Google informa que FAQ rich results são restritos a sites governamentais e de saúde reconhecidos; a marcação FAQ foi mantida por coerência semântica com conteúdo visível, não como promessa de destaque visual.
- O recurso Course List do Google está documentado como disponível em inglês. Não foi adotado como promessa de rich result para conteúdo em português; o catálogo utiliza CollectionPage e ItemList.

## Linha de base disponível em 31/12/2026
- AI Presence Score: 20/100 em três relatórios independentes (Claude, Gemini e ChatGPT/SEO Site Checkup). É uma medição da ferramenta, não uma métrica oficial de Google nem uma probabilidade de recomendação.
- AI Content Trust Score: 83%; relevância temática 95%; expertise percebida 72%; credibilidade percebida 70%.
- O relatório de conteúdo apontou como lacunas principais: detalhamento público de currículos, credenciais dos instrutores, critérios de avaliação/conclusão, comprovação documental de qualificações e estudos de caso/depoimentos verificáveis.
- Captura do Keyword Position Tracker mostra 18 linhas visíveis de uma lista maior; entre as linhas visíveis, 16 consultas têm posição registrada (33 a 99) e duas aparecem sem posição. Exemplos: treinamento de segurança do trabalho em altura (33), NR-33 para empresas (33), primeiros socorros para empresas (35), resgate em altura (37), Lei Lucas (69). Essas posições são da ferramenta, na configuração da captura, e não substituem dados do Search Console.

## Checklist obrigatório após a publicação
1. Fazer backup e publicar o pacote completo na raiz pública, preservando as pastas.
2. Confirmar HTTP 200 para `/`, `/cursos/`, `/sobre/`, as sete landing pages e `/faq/`; confirmar HTTPS e canonical sem `www`.
3. Abrir `/robots.txt`, `/sitemap.xml`, `/llms.txt` e `/llms-full.txt` no domínio e confirmar resposta HTTP 200.
4. Validar o XML do sitemap e enviá-lo no Google Search Console e Bing Webmaster Tools.
5. Inspecionar Home, Cursos, Sobre e as sete landing pages no Search Console; conferir renderização, canonical escolhido pelo Google e cobertura.
6. Testar JSON-LD com Schema Markup Validator e Rich Results Test; revisar avisos e erros, sem exigir FAQ rich result.
7. Instalar o container GTM autorizado, mapear os quatro eventos e validar com Tag Assistant/GA4 DebugView.
8. Validar formulários, WhatsApp, telefone, links, imagens, menu mobile e velocidade em PageSpeed Insights (mobile e desktop).
9. Atualizar o Perfil da Empresa no Google e manter NAP idêntico ao site.
10. Guardar os dados de D0 após a publicação: GA4, Search Console, Perfil da Empresa, tracker de palavras-chave e baseline de IA.

## Avaliação de 90 dias
A contagem deve começar na data em que o novo site estiver publicado e rastreável, não na data de geração do ZIP. No D+90, comparar o mesmo período e a mesma configuração da linha de base, com: impressões, cliques, CTR, consultas, posição média, páginas indexadas, sessões orgânicas, engajamento, cliques no WhatsApp, envios de formulário, chamadas, ações do Perfil da Empresa e repetição das consultas de visibilidade em IA.
