export type MenuCategory = 'all' | 'paes-doces' | 'tradicional' | 'bolos-cafe';

export interface BakeryItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'all'>;
  categoryLabel: string;
  availability: string;
  description: string;
  price: number;
  unit: string;
  image?: string;
  svgVariant?: 'coffee' | 'cheese-bread';
}

export interface PeakHourSlot {
  hour: string;
  level: number; // 15 to 100
  label: string;
  batch: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  timeAgo: string;
  foodScore: number;
  serviceScore: number;
  overallScore: number;
  comment: string;
  verifiedSource: string;
}

export const BUSINESS_INFO = {
  name: 'Padaria Pão Doce',
  category: 'Padaria',
  rating: 5.0,
  reviewCount: 2,
  address: 'R. Saíra da Serra, 214 - Cj Novo Centauro II, Arapongas - PR, 86709-536, Brasil',
  shortAddress: 'R. Saíra da Serra, 214 · Cj Novo Centauro II',
  cityState: 'Arapongas - PR',
  postalCode: '86709-536',
  plusCode: 'HGPV+3H Cj Novo Centauro II, Arapongas - PR, Brasil',
  shortPlusCode: 'HGPV+3H',
  hoursSummary: 'Aberto · Fecha 20:00',
  openingRange: '06:00 – 20:00',
  instagramUrl: 'https://www.instagram.com/padariapaodoce2024/',
  instagramHandle: '@padariapaodoce2024',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=R.+Sa%C3%ADra+da+Serra%2C+214+-+Cj+Novo+Centauro+II%2C+Arapongas+-+PR%2C+86709-536%2C+Brasil',
  heroImage: '/src/assets/images/hero_padaria_artisan_1796383801028.jpg',
};

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'paes-doces', label: 'Pães Doces' },
  { id: 'tradicional', label: 'Fornada Tradicional' },
  { id: 'bolos-cafe', label: 'Bolos & Café' },
];

export const BAKERY_MENU: BakeryItem[] = [
  {
    id: 'pao-doce-creme',
    name: 'Pão Doce de Creme & Coco',
    category: 'paes-doces',
    categoryLabel: 'Pães Doces',
    availability: 'Fornada contínua',
    description:
      'Massa fofa levemente adocicada com creme de baunilha artesanal e coco ralado fresco.',
    price: 4.5,
    unit: 'unidade',
    image: '/src/assets/images/item_pao_doce_creme_1796383801278.jpg',
  },
  {
    id: 'pao-frances',
    name: 'Pão Francês Quentinho',
    category: 'tradicional',
    categoryLabel: 'Fornada Tradicional',
    availability: 'A cada hora',
    description:
      'Casca fina e crocante com miolo macio, assado em forno de lastro ao longo do dia.',
    price: 17.9,
    unit: 'kg',
    image: '/src/assets/images/item_pao_frances_quente_1796383802664.jpg',
  },
  {
    id: 'rosca-leite-condensado',
    name: 'Rosca Doce de Leite Condensado',
    category: 'paes-doces',
    categoryLabel: 'Pães Doces',
    availability: 'Saída 09h e 15h',
    description:
      'Trança dourada regada com calda de leite condensado e cobertura de coco tostado.',
    price: 16.0,
    unit: 'unidade inteira',
    image: '/src/assets/images/item_rosca_doce_acucar_1796383803840.jpg',
  },
  {
    id: 'broa-fuba-bolo',
    name: 'Broa de Fubá & Bolo Caseiro',
    category: 'bolos-cafe',
    categoryLabel: 'Bolos & Café',
    availability: 'Todos os dias',
    description:
      'Receita de família com fubá mimoso e toque suave de erva-doce para acompanhar o café.',
    price: 12.5,
    unit: 'porção / fatia',
    image: '/src/assets/images/item_broa_fuba_bolo_1796383803440.jpg',
  },
  {
    id: 'pao-de-queijo',
    name: 'Pão de Queijo da Casa',
    category: 'tradicional',
    categoryLabel: 'Fornada Tradicional',
    availability: 'Pronto no balcão',
    description:
      'Assado na hora com queijo curado, casquinha firme por fora e interior leve e aerado.',
    price: 3.5,
    unit: 'unidade',
    image: '/src/assets/images/item_pao_de_queijo_1796391426240.jpg',
    svgVariant: 'cheese-bread',
  },
  {
    id: 'cafe-coado-pingado',
    name: 'Café Coado & Pingado',
    category: 'bolos-cafe',
    categoryLabel: 'Bolos & Café',
    availability: '06:00 – 20:00',
    description:
      'Café moído passado na hora, servido puro ou com leite vaporizado bem quente no balcão.',
    price: 5.0,
    unit: 'copo 180ml',
    image: '/src/assets/images/item_cafe_coado_pingado_1796391426689.jpg',
    svgVariant: 'coffee',
  },
];

export const FRIDAY_PEAK_HOURS: PeakHourSlot[] = [
  {
    hour: '06h',
    level: 68,
    label: 'Abertura com movimento crescente',
    batch: 'Primeira fornada de pão francês, pão de queijo e café passado.',
  },
  {
    hour: '09h',
    level: 86,
    label: 'Pico da manhã',
    batch: 'Pães doces de creme, roscas frescas e broas de fubá na vitrine.',
  },
  {
    hour: '12h',
    level: 54,
    label: 'Movimento moderado',
    batch: 'Reposição de pão francês e lanches rápidos para o almoço.',
  },
  {
    hour: '15h',
    level: 78,
    label: 'Café da tarde',
    batch: 'Bolos caseiros, rosca de leite condensado e fornada da tarde.',
  },
  {
    hour: '18h',
    level: 96,
    label: 'Maior movimento da sexta-feira',
    batch: 'Fornada cheia de pão francês e pães doces para levar para casa.',
  },
  {
    hour: '21h',
    level: 12,
    label: 'Fechado às 20:00',
    batch: 'Atendimento encerrado às 20h00. Preparo das massas do dia seguinte.',
  },
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rosangela-novaes',
    author: 'Rosângela Novaes',
    timeAgo: 'um ano atrás',
    foodScore: 5,
    serviceScore: 5,
    overallScore: 5,
    comment: 'Avaliação máxima em comida e atendimento no balcão.',
    verifiedSource: 'Google Maps',
  },
  {
    id: 'vinicius-felipe',
    author: 'Vinicius Felipe',
    timeAgo: 'um mês atrás',
    foodScore: 5,
    serviceScore: 5,
    overallScore: 5,
    comment: 'Experiência 5 estrelas na Padaria Pão Doce em Arapongas.',
    verifiedSource: 'Google Maps',
  },
];
