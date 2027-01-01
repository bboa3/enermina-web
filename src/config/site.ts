export const site = {
  name: 'Enermina',
  title: 'Enermina - Plataforma Única do Conteúdo Local',
  description:
    'Todo Moçambique na mão: documentos, profissionais, empresas e eventos locais. Enermina é para todo o Conteúdo Local e Global Conectando Moçambique.',
  url: 'https://www.localcontent.org',
  company: 'Mozambique Energy Intelligence, Lda',
  // Números da "Linha Verde" publicados nos Termos de Uso.
  phones: [
    { label: '(+258) 84 689 8928', href: 'tel:+258846898928' },
    { label: '(+258) 84 021 0169', href: 'tel:+258840210169' },
  ],
  whatsapp: '258846898928',
  enrolUrl: 'https://app.jotform.com/242935086162560?utm_source=jotform_pwa',
  // Endereço que recebe o formulário por POST (JSON). Vazio: o formulário abre o WhatsApp.
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? '',
  // Links da aplicação nas lojas. Vazio: a página indica "Brevemente".
  stores: {
    android: '',
    ios: '',
  },
};

export const hasApp = Boolean(site.stores.android || site.stores.ios);
