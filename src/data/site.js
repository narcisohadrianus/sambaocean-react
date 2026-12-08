/**
 * SAMBA OCEAN — conteúdos do site
 * ------------------------------------------------------------
 * Todos os textos do site estão neste ficheiro. Para alterar um texto,
 * edite-o aqui e volte a gerar o site (npm run build).
 * As imagens estão em /public/img (os caminhos abaixo começam por /img/).
 * Fonte dos textos: Apresentação Comercial SAMBA OCEAN (2026).
 */

/* ---------- Empresa e contactos ---------- */
export const company = {
  name: 'SAMBA OCEAN',
  legalName: 'SAMBA OCEAN – PRESTAÇÃO DE SERVIÇOS, Lda.',
  footerName: 'SAMBA OCEAN · PRESTAÇÃO DE SERVIÇOS, LDA',
  tagline: 'Excelência em carga e operações com segurança',
  closingTagline: 'A força que move o teu negócio',
  location: 'Talatona · Luanda · Angola',
  pills: ['Transporte de Mercadoria', 'Estiva', 'Aluguer de Máquinas Pesadas e Defensas'],
  shortDescription:
    'Soluções integradas, pautadas pela qualidade, eficiência e segurança, para mover a sua operação.',
  year: 2026,
  siteUrl: 'https://www.sambaocean.com',
};

export const contacts = {
  phone: '+244 924 188 376',
  phoneHref: 'tel:+244924188376',
  whatsapp: 'https://wa.me/244924188376',
  whatsappNumber: '244924188376',
  email: 'geral@sambaocean.com',
  emailHref: 'mailto:geral@sambaocean.com',
  website: 'www.sambaocean.com',
  websiteHref: 'https://www.sambaocean.com',
  addressLines: ['Condomínio Boulevard Benfica,', 'Torre B1, Casa nº 502,', 'Talatona – Luanda'],
  address: 'Condomínio Boulevard Benfica, Torre B1, Casa nº 502, Talatona – Luanda',
  mapQuery: 'Talatona, Luanda, Angola',
};

/* ---------- Navegação ---------- */
/* Menu principal (6 entradas; o logótipo também leva à página inicial).
   "children" = submenu que abre ao passar o rato / com o teclado. */
export const nav = [
  { to: '/', label: 'Início' },
  { to: '/sobre', label: 'Quem somos' },
  {
    to: '/servicos',
    label: 'Serviços',
    children: [
      { to: '/servicos#transporte', label: 'Transporte de Mercadoria' },
      { to: '/servicos#estiva', label: 'Estiva' },
      { to: '/servicos#maquinas', label: 'Aluguer de Máquinas Pesadas e Defensas' },
      { to: '/servicos#como-actuamos', label: 'Como actuamos' },
    ],
  },
  { to: '/sectores', label: 'Sectores' },
  { to: '/porque-nos', label: 'Porquê nós' },
  { to: '/contactos', label: 'Contactos' },
];

/* Lista simples das páginas (usada também na página 404) */
export const footerNav = nav.map(({ to, label }) => ({ to, label }));

/* ---------- Rodapé (4 colunas: marca · empresa · serviços · contactos) ---------- */
export const footer = {
  description:
    'Soluções integradas, pautadas pela qualidade, eficiência e segurança, para mover a sua operação.',
  /* Botões redondos por baixo da descrição (a SAMBA OCEAN não tem redes sociais) */
  quickLinks: [
    { icon: 'whatsapp', href: 'https://wa.me/244924188376', label: 'WhatsApp (abre numa nova janela)', external: true },
    { icon: 'phone', href: 'tel:+244924188376', label: 'Ligar para +244 924 188 376' },
    { icon: 'mail', href: 'mailto:geral@sambaocean.com', label: 'Enviar e-mail para geral@sambaocean.com' },
  ],
  columns: [
    {
      title: 'Empresa',
      links: [
        { to: '/', label: 'Início' },
        { to: '/sobre', label: 'Quem somos' },
        { to: '/sectores', label: 'Sectores' },
        { to: '/porque-nos', label: 'Porquê nós' },
        { to: '/contactos', label: 'Contactos' },
      ],
    },
    {
      title: 'Serviços',
      links: [
        { to: '/servicos#transporte', label: 'Transporte de Mercadoria' },
        { to: '/servicos#estiva', label: 'Estiva' },
        { to: '/servicos#maquinas', label: 'Aluguer de Máquinas Pesadas e Defensas' },
        { to: '/servicos#como-actuamos', label: 'Como actuamos' },
      ],
    },
  ],
  contactsTitle: 'Contactos',
  addressLines: ['Condomínio Boulevard Benfica, Torre B1, Casa nº 502', 'Talatona — Luanda, Angola'],
  copyright: '© 2026 SAMBA OCEAN – Prestação de Serviços, Lda. Todos os direitos reservados',
  /* Dados legais na barra do rodapé (a apresentação actual não os indica) */
  legal: [
    { label: 'NIF', value: '5003456773' },
    { label: 'Matrícula', value: '40138-26/260818' },
  ],
};

/* ---------- Metadados (título + descrição por página) ---------- */
export const meta = {
  home: {
    title: 'SAMBA OCEAN · Transporte de Mercadoria, Estiva e Aluguer de Máquinas Pesadas e Defensas',
    description:
      'Excelência em carga e operações com segurança. Transporte de mercadoria, estiva e aluguer de máquinas pesadas e defensas, a partir de Talatona, Luanda.',
  },
  sobre: {
    title: 'Quem Somos · SAMBA OCEAN',
    description:
      'Conheça a SAMBA OCEAN: sociedade comercial de direito angolano, sediada em Talatona, Luanda. Missão, visão e valores.',
  },
  servicos: {
    title: 'Serviços · Transporte de Mercadoria, Estiva e Aluguer de Máquinas Pesadas e Defensas · SAMBA OCEAN',
    description:
      'Transporte de mercadoria em todo o território nacional, estiva com equipas treinadas e aluguer de máquinas pesadas e defensas com operador especializado.',
  },
  sectores: {
    title: 'Sectores de Actuação · SAMBA OCEAN',
    description:
      'Logístico, portos e terminais e indústria: soluções desenhadas para responder às exigências críticas de sectores fundamentais da economia nacional.',
  },
  porque: {
    title: 'Porquê a Samba Ocean? · SAMBA OCEAN',
    description:
      'Ponto único de contacto, proposta formal em 24h, cobertura nacional, equipas treinadas, operações seguradas e acompanhamento até à entrega.',
  },
  contactos: {
    title: 'Contactos e Pedido de Proposta · SAMBA OCEAN',
    description:
      'Fale com a SAMBA OCEAN: +244 924 188 376 · geral@sambaocean.com · Condomínio Boulevard Benfica, Torre B1, Casa nº 502, Talatona – Luanda.',
  },
  notFound: {
    title: 'Página não encontrada · SAMBA OCEAN',
    description: 'A página que procura não existe ou foi movida.',
  },
};

/* ---------- Imagens (largura/altura reais para evitar saltos de layout) ---------- */
export const images = {
  hero: { src: '/img/hero.webp', w: 1860, h: 1600, alt: 'Descarga de contentor acompanhada pela equipa SAMBA OCEAN' },
  camiaoEquipa: { src: '/img/camiao-equipa.webp', w: 1600, h: 1200, alt: 'Camião amarelo com contentor e dois colaboradores da SAMBA OCEAN em armazém' },
  equipaArmazem: { src: '/img/equipa-armazem.webp', w: 1280, h: 960, alt: 'Dois colaboradores da SAMBA OCEAN, com colete e capacete, em frente a mercadoria paletizada' },
  transporteCamiao: { src: '/img/transporte-camiao.webp', w: 1600, h: 1200, alt: 'Camião com semirreboque de contentor e colaborador de colete refletor' },
  operacaoContentor: { src: '/img/operacao-contentor.webp', w: 1600, h: 1200, alt: 'Colaborador da SAMBA OCEAN junto a camião com contentor em armazém' },
  estivaDescarga: { src: '/img/estiva-descarga.webp', w: 960, h: 1280, alt: 'Colaborador da equipa de operações da SAMBA OCEAN a acompanhar a descarga de um camião' },
  estivaCarga: { src: '/img/estiva-carga.webp', w: 960, h: 1280, alt: 'Colaborador de colete SAMBA OCEAN a manusear fardos de mercadoria em armazém' },
  armazemEstiva: { src: '/img/armazem-estiva.webp', w: 1600, h: 1200, alt: 'Equipa de estiva a organizar mercadoria em armazém' },
  armazemCarga: { src: '/img/armazem-carga.webp', w: 1600, h: 1200, alt: 'Armazém com mercadoria organizada e equipa em operação' },
  supervisao: { src: '/img/supervisao.webp', w: 960, h: 1280, alt: 'Responsável da SAMBA OCEAN com prancheta a supervisionar uma operação' },
  responsavelCamiao: { src: '/img/responsavel-camiao.webp', w: 960, h: 1280, alt: 'Responsável de operações da SAMBA OCEAN junto a um camião' },
  equipaCamiao: { src: '/img/equipa-camiao.webp', w: 960, h: 1280, alt: 'Dois colaboradores da SAMBA OCEAN junto a um camião amarelo' },
  colaborador: { src: '/img/colaborador-colete.webp', w: 960, h: 1280, alt: 'Colaborador da SAMBA OCEAN de colete refletor em armazém' },
  maquinasCarregadora: { src: '/img/maquinas-carregadora.webp', w: 1040, h: 600, alt: 'Pá carregadora em estaleiro com operador' },
  maquinasOperadora: { src: '/img/maquinas-operadora.webp', w: 1650, h: 1150, alt: 'Profissional de capacete com prancheta junto a um empilhador em armazém' },
  sectorPortos: { src: '/img/sector-portos.webp', w: 1054, h: 725, alt: 'Terminal portuário com gruas e contentores' },
  sectorIndustria: { src: '/img/sector-industria.webp', w: 1040, h: 725, alt: 'Profissional de colete refletor num pavilhão industrial' },
  sectorConstrucao: { src: '/img/sector-construcao.webp', w: 1040, h: 725, alt: 'Trabalhadores de capacete numa obra de construção civil' },
  estivaPorto: { src: '/img/estiva-porto-sacaria.webp', w: 1600, h: 1200, alt: 'Equipa de estiva da SAMBA OCEAN, de colete e capacete, a descarregar sacos de mercadoria no cais do porto' },
  estivaCais: { src: '/img/estiva-cais-porto.webp', w: 900, h: 600, alt: 'Estivadores da SAMBA OCEAN a movimentar sacaria no cais, com um navio atracado ao fundo' },
  estivaPorao: { src: '/img/estiva-porao-navio.webp', w: 720, h: 480, alt: 'Vista de cima de estivadores da SAMBA OCEAN a manusear sacos no porão de um navio' },
  equipaBriefing: { src: '/img/equipa-briefing-porto.webp', w: 1280, h: 720, alt: 'Responsável da SAMBA OCEAN a orientar a equipa de operações no porto, junto a contentores e a um navio' },
  equipaPorto: { src: '/img/equipa-estiva-porto.webp', w: 1600, h: 1200, alt: 'Equipa de estiva da SAMBA OCEAN, de colete e capacete, reunida no terminal portuário' },
  equipaCais: { src: '/img/equipa-cais-alinhada.webp', w: 1920, h: 1080, alt: 'Equipa de operações da SAMBA OCEAN, de colete e capacete, alinhada no cais junto a um navio e a camiões' },
  /* Fotos do carrossel da página inicial */
  bannerBriefing: { src: '/img/banner-equipa-briefing.webp', w: 1920, h: 1080, alt: 'Responsável da SAMBA OCEAN a orientar a equipa de operações no cais, junto a contentores e a um navio' },
  bannerCais: { src: '/img/banner-estiva-cais.webp', w: 1920, h: 1080, alt: 'Equipa de operações da SAMBA OCEAN a movimentar sacaria no cais, com camião e navio ao fundo' },
  bannerPorao: { src: '/img/banner-estiva-porao.webp', w: 1920, h: 1084, alt: 'Vista de cima da equipa de estiva da SAMBA OCEAN a manusear sacos no porão de um navio' },
  bannerMaquinasPesadas: { src: '/img/banner-maquinas-pesadas.webp', w: 1920, h: 1080, alt: 'Máquinas pesadas — pá carregadora de rastos, cilindro compactador e escavadoras — num terreno em preparação' },
  bannerTerminal: { src: '/img/banner-terminal-contentores.webp', w: 1920, h: 1008, alt: 'Terminal portuário com contentores empilhados, grua e camiões sobre plataformas' },
  bannerIndustria: { src: '/img/banner-industria.webp', w: 1920, h: 1192, alt: 'Complexo industrial com colunas, tubagens e estruturas verdes' },
  bannerCamioes: { src: '/img/banner-camioes-contentor.webp', w: 1870, h: 1078, alt: 'Camiões com contentores em fila, com um profissional de colete a fazer o controlo da carga' },
  cardTerminal: { src: '/img/card-terminal-contentores.webp', w: 960, h: 521, alt: 'Terminal portuário com grua e contentores empilhados' },
  cardTerminalCamioes: { src: '/img/card-armazem-distribuicao.webp', w: 780, h: 470, alt: 'Armazém de distribuição com estantes e paletes de mercadoria organizadas' },
  cardCamioesRota: { src: '/img/card-camioes-rota.webp', w: 960, h: 388, alt: 'Camiões com contentores em fila, com um profissional de colete a controlar a carga' },
  bannerDefensas: { src: '/img/banner-defensas.webp', w: 1920, h: 1372, alt: 'Defensas portuárias de borracha presas ao cais, ao longo da linha de atracação' },
  bannerMaquinas: { src: '/img/banner-maquinas-operadora.webp', w: 1920, h: 840, alt: 'Profissional de capacete amarelo ao telefone junto a um empilhador em armazém' },
};

/* ---------- Carrossel da página inicial (4 destaques) ---------- */
export const heroSlides = [
  {
    title: 'Excelência em carga e operações com segurança',
    text: 'Soluções integradas, pautadas pela qualidade, eficiência e segurança, para mover a sua operação.',
    cta: { label: 'Pedir proposta', to: '/contactos#proposta' },
    image: images.bannerBriefing,
    position: '30% 40%',
  },
  {
    title: 'Transporte de Mercadoria',
    text: 'Em todo o território nacional, com segurança e acompanhamento rigoroso.',
    cta: { label: 'Saiba mais', to: '/servicos#transporte' },
    image: images.bannerCamioes,
    position: '45% 72%',
  },
  {
    title: 'Aluguer de Máquinas Pesadas e Defensas',
    text: 'Defensas para absorção de impacto na atracação, em portos e terminais.',
    cta: { label: 'Saiba mais', to: '/servicos#maquinas' },
    image: images.bannerDefensas,
    position: '50% 62%',
  },
  {
    title: 'Aluguer de Máquinas Pesadas e Defensas',
    text: 'Apoie a sua operação sem necessidade de investimento em activos fixos.',
    cta: { label: 'Saiba mais', to: '/servicos#maquinas' },
    image: images.bannerMaquinasPesadas,
    position: 'center 55%',
  },
];

/* ---------- Quem somos ---------- */
export const about = {
  eyebrow: '01 — Quem Somos',
  title: 'Quem Somos',
  text:
    'A SAMBA OCEAN é uma sociedade comercial de direito angolano, sediada em Talatona, Luanda, especializada em movimentação e distribuição de mercadorias e soluções operacionais ligadas ao sector logístico, industrial, portos e terminais.',
  quote: 'Somos parceiros operacionais que actuam na resolução de desafios logísticos e operacionais.',
  quoteHighlights: ['parceiros operacionais'],
};

export const mission = {
  eyebrow: 'Missão, Visão e Valores',
  title: 'Missão e Visão',
  subtitle: 'Qualidade, eficiência e segurança ao serviço de cada cliente',
  mission:
    'A missão da SAMBA OCEAN – PRESTAÇÃO DE SERVIÇOS, Lda. é oferecer soluções integradas pautadas pela qualidade, eficiência e segurança, garantindo respostas rápidas e personalizadas às necessidades dos clientes e contribuindo para a optimização dos seus resultados.',
  vision:
    'Ser uma empresa de referência e excelência, a nível nacional e continental, nas áreas de actuação: Transporte de Mercadoria, Estiva e Aluguer de Máquinas Pesadas e Defensas.',
  summary:
    'Soluções integradas de transporte, estiva e aluguer de equipamentos, com respostas rápidas e personalizadas às necessidades de cada cliente.',
};

export const values = {
  eyebrow: 'Missão, Visão e Valores',
  title: 'Os Nossos Valores',
  /* Frase da apresentação: valores enunciados num só parágrafo */
  intro:
    'Excelência na qualidade e melhoria contínua, Integridade com ética, transparência e honestidade, Responsabilidade no rigoroso cumprimento das obrigações e Compromisso com o Cliente em soluções personalizadas e respostas eficazes.',
  items: [
    { icon: 'star', title: 'Excelência', text: 'Na qualidade e melhoria contínua.' },
    { icon: 'scale', title: 'Integridade', text: 'Com ética, transparência e honestidade.' },
    { icon: 'checkCircle', title: 'Responsabilidade', text: 'No rigoroso cumprimento das obrigações.' },
    { icon: 'handshake', title: 'Compromisso com o Cliente', text: 'Em soluções personalizadas e respostas eficazes.' },
  ],
};

/* ---------- Serviços / Áreas de Actuação ---------- */
export const servicesIntro = {
  eyebrow: '03 — Áreas de Actuação',
  title: 'Áreas de Actuação',
  text: 'Soluções integradas para mover a sua operação em todo o território nacional.',
};

export const services = [
  {
    id: 'transporte',
    filterLabel: 'Transporte',
    number: '01',
    icon: 'truck',
    eyebrow: '03 — Áreas de Actuação',
    title: 'Transporte de Mercadoria',
    short: 'Em todo o território nacional, com segurança e acompanhamento rigoroso.',
    intro:
      'Transportamos mercadorias em todo o território nacional, com foco em segurança e acompanhamento rigoroso.',
    items: [
      { icon: 'box', title: 'Cargas Gerais e Contentorizadas', text: 'Capacidade para mover diversos tipos de mercadorias com segurança.', image: images.cardTerminal },
      { icon: 'warehouse', title: 'Distribuição Estratégica', text: 'Logística directa para empresas, armazéns e obras em todo o país.', image: images.cardTerminalCamioes },
      { icon: 'route', title: 'Gestão de Rotas', text: 'Planeamento optimizado e acompanhamento em tempo real da carga.', image: images.cardCamioesRota },
    ],
    highlight: { label: 'Cobertura', text: 'Em todo o território nacional' },
    image: images.camiaoEquipa,
    cardImage: images.transporteCamiao,
  },
  {
    id: 'estiva',
    filterLabel: 'Estiva',
    number: '02',
    icon: 'team',
    eyebrow: '03 — Áreas de Actuação',
    title: 'Estiva',
    short: 'Carga e descarga de mercadoria com máxima segurança e rapidez.',
    intro: 'Disponibilizamos equipas treinadas para operações de carga e descarga com máxima segurança e rapidez.',
    items: [
      { icon: 'container', title: 'Carga e descarga de mercadoria', image: images.estivaDescarga },
      { icon: 'package', title: 'Manuseamento de mercadoria pesada e delicada', image: images.estivaCarga },
      { icon: 'warehouse', title: 'Organização logística de mercadoria', image: { src: '/img/card-armazem-estantes.webp', w: 960, h: 640, alt: 'Corredor de armazém com estantes, paletes e caixas organizadas' } },
    ],
    highlight: { label: 'Equipas treinadas', text: 'Carga e descarga com máxima segurança e rapidez' },
    image: images.estivaPorto,
    cardImage: images.estivaPorao,
  },
  {
    id: 'maquinas',
    filterLabel: 'Máquinas',
    number: '03',
    icon: 'loader',
    eyebrow: '03 — Áreas de Actuação',
    title: 'Aluguer de Máquinas Pesadas e Defensas',
    short: 'Equipamento com operador especializado, sem investimento em activos fixos.',
    intro: 'Apoie a sua operação sem necessidade de investimento em activos fixos.',
    items: [
      { icon: 'forklift', title: 'Movimentação de grandes volumes', image: { src: '/img/card-grua-contentor.webp', w: 678, h: 452, alt: 'Camião com grua a movimentar um contentor, acompanhado por um profissional de colete' } },
      { icon: 'loader', title: 'Preparação de terrenos', image: { src: '/img/card-preparacao-terreno.webp', w: 428, h: 321, alt: 'Cilindro compactador a preparar um terreno de terra batida' } },
      { icon: 'shield', title: 'Absorção de impacto', image: images.estivaCais, hideInSlider: true },
    ],
    highlight: { label: 'Equipamentos', text: 'Equipamento com operador especializado' },
    image: { src: '/img/maquinas-defensas.webp', w: 1400, h: 1195, alt: 'Máquinas pesadas num terreno em preparação e defensas portuárias presas ao cais' },
    cardImage: images.maquinasCarregadora,
  },
];

/* ---------- Como actuamos ---------- */
export const process = {
  eyebrow: '04 — Como Actuamos nas Operações',
  title: 'Como Actuamos',
  /* Texto de ligação construído a partir da apresentação (ponto único de contacto) */
  intro: 'Ponto único de contacto: serviços integrados para simplificar a sua coordenação logística.',
  steps: [
    { number: '01', icon: 'search', title: 'Diagnóstico da necessidade do cliente' },
    { number: '02', icon: 'fileClock', title: 'Proposta comercial formal em 24h', featured: true },
    { number: '03', icon: 'team', title: 'Mobilização logística e de equipas' },
    { number: '04', icon: 'eye', title: 'Execução da operação com acompanhamento' },
    { number: '05', icon: 'flag', title: 'Conclusão da operação' },
  ],
};

export const insurance = {
  title: 'Protecção e responsabilidade operacional',
  text:
    'As nossas operações contam com cobertura de seguros. Assumimos a responsabilidade pelos danos e prejuízos causados que nos sejam imputáveis.',
};

/* ---------- Sectores ---------- */
export const sectors = {
  eyebrow: '05 — Sectores de Actuação',
  title: 'Sectores de Actuação',
  intro:
    'As nossas soluções são desenhadas para responder às exigências críticas de sectores fundamentais da economia nacional.',
  items: [
    {
      number: '01',
      icon: 'truck',
      title: 'Logístico',
      text: 'Movimentação e distribuição de mercadorias.',
      related: ['Transporte de Mercadoria', 'Estiva'],
      image: { src: '/img/sector-logistico.webp', w: 780, h: 470, alt: 'Armazém logístico com estantes e paletes de mercadoria organizadas' },
    },
    {
      number: '02',
      icon: 'anchor',
      title: 'Portos e Terminais',
      text: 'Movimentação e descarga de contentores.',
      related: ['Estiva', 'Aluguer de Máquinas Pesadas e Defensas'],
      image: { src: '/img/sector-porto-luanda.webp', w: 1100, h: 733, alt: 'Vista aérea do porto de Luanda, com cais, armazéns, gruas e rebocadores' },
    },
    {
      number: '03',
      icon: 'factory',
      title: 'Indústria',
      text: 'Abastecimento e distribuição de mercadoria.',
      related: ['Transporte de Mercadoria', 'Estiva'],
      image: { src: '/img/sector-industria-refinaria.webp', w: 980, h: 550, alt: 'Instalação industrial com colunas e tubagens e equipas de colete refletor no local' },
    },
  ],
};

/* ---------- Cobertura nacional (a partir de "Porquê a Samba Ocean?") ---------- */
export const coverage = {
  title: 'Cobertura nacional',
  label: 'Em todo o território nacional',
  text: 'Rede de motoristas, estiva e parceiros distribuídos por Angola.',
  follow: 'Operação seguida de perto até à entrega final da mercadoria.',
};

/* ---------- Qualidade e execução ---------- */
export const quality = {
  eyebrow: '06 — Qualidade, Segurança e Execução',
  title: 'Qualidade e Execução',
  statement:
    'O nosso compromisso é com a qualidade do serviço, segurança na execução e cumprimento total dos acordos.',
  statementHighlights: ['qualidade do serviço', 'segurança na execução', 'cumprimento total'],
  items: [
    { icon: 'star', title: 'Qualidade do serviço', text: 'Melhoria contínua em cada operação.' },
    { icon: 'shield', title: 'Segurança na execução', text: 'Equipas treinadas e cobertura de seguros.' },
    { icon: 'checkCircle', title: 'Cumprimento dos acordos', text: 'Rigor nos prazos e nas obrigações assumidas.' },
  ],
};

/* ---------- Porquê a Samba Ocean ---------- */
export const why = {
  eyebrow: '07 — Porquê a Samba Ocean?',
  title: 'Porquê a Samba Ocean?',
  intro: 'Seis razões para confiar a sua operação à SAMBA OCEAN.',
  items: [
    {
      icon: 'target',
      title: 'Ponto único de contacto',
      text: 'Serviços integrados para simplificar a sua coordenação logística.',
      detail:
        'Transporte de mercadoria, estiva e aluguer de máquinas pesadas e defensas coordenados por uma só equipa, do diagnóstico da necessidade à conclusão da operação.',
    },
    {
      icon: 'fileClock',
      title: 'Proposta formal em 24h',
      text: 'Resposta comercial rápida e personalizada a cada necessidade.',
      detail:
        'Depois do diagnóstico da sua necessidade, recebe uma proposta comercial formal em 24h.',
    },
    {
      icon: 'globe',
      title: 'Cobertura nacional',
      text: 'Rede de motoristas, estiva e parceiros distribuídos por Angola.',
      detail: 'Transportamos mercadorias em todo o território nacional, com foco em segurança e acompanhamento rigoroso.',
    },
    {
      icon: 'team',
      title: 'Equipas treinadas',
      text: 'Carga e descarga com máxima segurança e rapidez.',
      detail:
        'Equipas preparadas para a carga e descarga de mercadoria e para o manuseamento de mercadoria pesada e delicada.',
    },
    {
      icon: 'shield',
      title: 'Operações seguradas',
      text: 'Cobertura de seguros e responsabilidade pelos danos que nos sejam imputáveis.',
      detail:
        'As nossas operações contam com cobertura de seguros. Assumimos a responsabilidade pelos danos e prejuízos causados que nos sejam imputáveis.',
    },
    {
      icon: 'flag',
      title: 'Acompanhamento até à entrega',
      text: 'Operação seguida de perto até à entrega final da mercadoria.',
      detail: 'Execução da operação com acompanhamento, até à conclusão da operação.',
    },
  ],
};

/* ---------- Chamada para acção ---------- */
export const cta = {
  eyebrow: 'Obrigado · Contactos',
  title: 'Proposta formal em 24h',
  text: 'Conte-nos o que precisa de mover. Fazemos o diagnóstico da sua necessidade e enviamos uma proposta comercial formal em 24h.',
};

/* ---------- Formulário: serviços e províncias ---------- */
export const formServices = [
  'Transporte de Mercadoria',
  'Estiva',
  'Aluguer de Máquinas Pesadas e Defensas',
  'Solução integrada (vários serviços)',
  'Outro',
];

export const provinces = [
  'Bengo', 'Benguela', 'Bié', 'Cabinda', 'Cuando', 'Cubango', 'Cuanza Norte', 'Cuanza Sul',
  'Cunene', 'Huambo', 'Huíla', 'Icolo e Bengo', 'Luanda', 'Lunda Norte', 'Lunda Sul', 'Malanje',
  'Moxico', 'Moxico Leste', 'Namibe', 'Uíge', 'Zaire',
];

/* ---------- Dados oficiais (página Quem somos) ---------- */
export const officialData = [
  { label: 'NIF', value: '5003456773' },
  { label: 'Matrícula', value: '40138-26/260818' },
  { label: 'Sede', value: 'Talatona, Luanda, Angola' },
];
