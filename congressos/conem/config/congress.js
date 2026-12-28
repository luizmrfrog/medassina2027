export const congress = {
  slug: 'conem',
  shortName: 'CONEM',
  officialName: 'Congresso Nordestino de Estudantes de Medicina',
  canonicalBase: 'https://medassina.com.br/conem/',
  locale: 'pt-BR',
  timezone: 'America/Recife',
  startsAt: '2027-09-17T08:00:00-03:00',
  endsAt: '2027-09-19T18:00:00-03:00',
  prototype: true,
  registration: {
    status: 'available',
    href: '',
    pageHref: '/conem/#ingresso',
    promotionalLotFilledPercent: 92,
  },
  congressista: {
    href: '',
  },
  contact: {
    phone: '+55 (62) 98190-1910',
    email: 'adm@medassina.com.br',
    instagram: '@congressonordestino',
    whatsapp: '5562981901910',
    whatsappConfirmed: true,
  },
  sponsors: {
    master: {
      name: 'MEDGRUPO',
      confirmed: true,
    },
  },
  logos: {
    color: 'assets/img/logo-conem.webp',
    white: 'assets/img/logo-conem-negativo.webp',
    black: 'assets/logos/LOGO_CONEM_PRETA.svg',
  },
  navigation: [
    { id: 'visao', label: 'Visão', href: '/conem/#visao' },
    { id: 'local', label: 'Local', href: '/conem/#local' },
    { id: 'minicursos', label: 'Minicursos', href: '/conem/#minicursos' },
    { id: 'cientifico', label: 'Científico', href: '/conem/#cientifico' },
    { id: 'anais', label: 'Anais', href: '/conem/anais/' },
    { id: 'congressista', label: 'Área do Congressista', href: '' },
    { id: 'ingresso', label: 'Ingresso', href: '/conem/#ingresso' },
  ],
};
