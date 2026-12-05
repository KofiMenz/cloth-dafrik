export type Picture = number;

export const IMG = {
  hero: require('@/assets/images/catalog/hero-editorial.jpg'),
  women: require('@/assets/images/catalog/womens-ankara.jpg'),
  men: require('@/assets/images/catalog/mens-agbada.jpg'),
  kente: require('@/assets/images/catalog/kente-fabric.jpg'),
  accessories: require('@/assets/images/catalog/accessories-still.jpg'),
  runway: require('@/assets/images/catalog/runway-show.jpg'),
  kids: require('@/assets/images/catalog/kids-cultural.jpg'),
  designer: require('@/assets/images/catalog/designer-portrait.jpg'),
  street: require('@/assets/images/catalog/streetwear-accra.jpg'),
  bridal: require('@/assets/images/catalog/bridal-kente.jpg'),
};

export const categories = [
  'Women',
  'Men',
  'Children',
  'Streetwear',
  'Wedding',
  'Accessories',
  'Fabric',
] as const;

export type Category = (typeof categories)[number];

export type Country = {
  name: string;
  fabric: string;
  tone: string;
};

export const countries: Country[] = [
  { name: 'Ghana', fabric: 'Kente · Fugu', tone: '#1E3A2B' },
  { name: 'Nigeria', fabric: 'Ankara · Aso Oke', tone: '#5C1F2E' },
  { name: 'Senegal', fabric: 'Boubou · Bazin', tone: '#A65E3F' },
  { name: 'South Africa', fabric: 'Shweshwe', tone: '#31323B' },
  { name: 'Kenya', fabric: 'Kitenge · Maasai', tone: '#7A4632' },
  { name: "Côte d'Ivoire", fabric: 'Woodin · Kita', tone: '#8A5A1E' },
  { name: 'Mali', fabric: 'Bogolan', tone: '#55402C' },
  { name: 'Ethiopia', fabric: 'Habesha', tone: '#6B2B29' },
];

export type Designer = {
  id: string;
  name: string;
  brand: string;
  country: string;
  city: string;
  verified: boolean;
  since: number;
  followers: number;
  rating: number;
  reviews: number;
  products: number;
  specialty: string;
  story: string;
  image: Picture;
};

export const designers: Designer[] = [
  {
    id: 'nkyinkyim',
    name: 'Nana Ama Boateng',
    brand: 'Nkyinkyim Atelier',
    country: 'Ghana',
    city: 'Accra',
    verified: true,
    since: 2016,
    followers: 21400,
    rating: 4.9,
    reviews: 812,
    products: 128,
    specialty: 'Modern kente & bridal couture',
    story:
      'Trained in Accra and London, Nana Ama works with Bonwire weavers to carry kente into contemporary silhouettes. Every piece is cut in her Osu atelier and finished by a team of nine seamstresses.',
    image: IMG.designer,
  },
  {
    id: 'house-of-agbada',
    name: 'Tunde Adeyemi',
    brand: 'House of Agbada',
    country: 'Nigeria',
    city: 'Lagos',
    verified: true,
    since: 2011,
    followers: 38600,
    rating: 4.9,
    reviews: 1240,
    products: 96,
    specialty: 'Hand-embroidered agbada & occasion wear',
    story:
      'A Lagos institution for ceremonial menswear. Each agbada is embroidered by hand in Surulere, with production runs kept small so every commission is finished to measure.',
    image: IMG.men,
  },
  {
    id: 'atelier-sahel',
    name: 'Aïssatou Diallo',
    brand: 'Atelier Sahel',
    country: 'Mali',
    city: 'Bamako',
    verified: true,
    since: 2018,
    followers: 12800,
    rating: 4.8,
    reviews: 402,
    products: 64,
    specialty: 'Bogolan, bazin & handwoven accessories',
    story:
      'Aïssatou sources bogolan from women-led cooperatives along the Niger river and pairs it with vegetable-tanned leather. Slow production, lasting pieces.',
    image: IMG.accessories,
  },
  {
    id: 'mokoena',
    name: 'Thandiwe Mokoena',
    brand: 'Mokoena Studio',
    country: 'South Africa',
    city: 'Johannesburg',
    verified: true,
    since: 2014,
    followers: 27300,
    rating: 4.7,
    reviews: 588,
    products: 84,
    specialty: 'Shweshwe tailoring & East African streetwear',
    story:
      'Thandiwe reworks indigo shweshwe and Kenyan shuka cloth into pieces designed for city life, made in small batches in Maboneng.',
    image: IMG.women,
  },
  {
    id: 'habesha-threads',
    name: 'Hirut Bekele',
    brand: 'Habesha Threads',
    country: 'Ethiopia',
    city: 'Addis Ababa',
    verified: true,
    since: 2017,
    followers: 9800,
    rating: 4.9,
    reviews: 315,
    products: 48,
    specialty: 'Handspun cotton & tilet embroidery',
    story:
      'Habesha Threads works with hand-spinners in Bahir Dar. Each kemis carries tilet embroidery stitched by hand, taking four to six weeks from loom to finish.',
    image: IMG.bridal,
  },
];

export type Availability = 'Ready-made' | 'Made-to-order' | 'Custom-made' | 'Pre-order';

export type Product = {
  id: string;
  name: string;
  designerId: string;
  country: string;
  city: string;
  category: Category;
  price: number;
  images: Picture[];
  rating: number;
  reviews: number;
  availability: Availability;
  material: string;
  sizes: string[];
  colours: string[];
  production: string;
  delivery: string;
  verified: boolean;
  customisable: boolean;
  description: string;
  fabric: string;
};

export const products: Product[] = [
  {
    id: 'akosua-gown',
    name: 'Akosua Ankara Gown',
    designerId: 'nkyinkyim',
    country: 'Ghana',
    city: 'Accra',
    category: 'Women',
    price: 890,
    images: [IMG.women, IMG.hero],
    rating: 4.8,
    reviews: 126,
    availability: 'Made-to-order',
    material: 'Hand-picked wax print cotton',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colours: ['Amber', 'Indigo'],
    production: '7–10 days',
    delivery: 'Ghana & international',
    verified: true,
    customisable: true,
    description:
      'A fitted bodice and full skirt cut from wax print selected at Makola market. Puff sleeves, hidden side pockets and a hand-finished hem. Made to order in Accra.',
    fabric: 'Ankara',
  },
  {
    id: 'royal-agbada',
    name: 'Royal Heritage Agbada',
    designerId: 'house-of-agbada',
    country: 'Nigeria',
    city: 'Lagos',
    category: 'Men',
    price: 1250,
    images: [IMG.men, IMG.bridal],
    rating: 4.9,
    reviews: 214,
    availability: 'Ready-made',
    material: 'Premium brocade',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colours: ['Burgundy', 'Ivory'],
    production: 'Ships in 48 hours',
    delivery: 'Ghana, Nigeria & international',
    verified: true,
    customisable: true,
    description:
      'Three-piece agbada with hand-guided gold embroidery at the chest and cuffs. Cut generously for ceremony, finished with matching trousers and a cap.',
    fabric: 'Brocade',
  },
  {
    id: 'bonwire-kente',
    name: 'Bonwire Kente, Handwoven',
    designerId: 'nkyinkyim',
    country: 'Ghana',
    city: 'Bonwire',
    category: 'Fabric',
    price: 320,
    images: [IMG.kente, IMG.hero],
    rating: 5.0,
    reviews: 89,
    availability: 'Ready-made',
    material: 'Cotton & rayon kente',
    sizes: ['2 yards', '4 yards', '6 yards'],
    colours: ['Gold / Green', 'Burgundy / Gold'],
    production: 'Ships in 48 hours',
    delivery: 'Worldwide',
    verified: true,
    customisable: false,
    description:
      'Handwoven on a traditional loom in Bonwire, the historic home of kente. Sold by the yard, with patterns selected by the weaver.',
    fabric: 'Kente',
  },
  {
    id: 'sokona-tote',
    name: 'Sokona Woven Tote',
    designerId: 'atelier-sahel',
    country: 'Mali',
    city: 'Bamako',
    category: 'Accessories',
    price: 540,
    images: [IMG.accessories, IMG.kente],
    rating: 4.7,
    reviews: 63,
    availability: 'Made-to-order',
    material: 'Handwoven cotton & leather',
    sizes: ['One size'],
    colours: ['Forest', 'Clay'],
    production: '10–14 days',
    delivery: 'Worldwide',
    verified: true,
    customisable: false,
    description:
      'A structured market tote woven by a Bamako cooperative, with vegetable-tanned leather handles and a cotton lining.',
    fabric: 'Handwoven cotton',
  },
  {
    id: 'accra-hoodie',
    name: 'Accra Ankara Hoodie',
    designerId: 'nkyinkyim',
    country: 'Ghana',
    city: 'Accra',
    category: 'Streetwear',
    price: 460,
    images: [IMG.street, IMG.women],
    rating: 4.6,
    reviews: 98,
    availability: 'Ready-made',
    material: 'Brushed cotton fleece',
    sizes: ['S', 'M', 'L', 'XL'],
    colours: ['Cream', 'Forest'],
    production: 'Ships in 48 hours',
    delivery: 'Ghana & international',
    verified: true,
    customisable: false,
    description:
      'An oversized hoodie in heavyweight fleece with subtle kente-inspired embroidery at the cuff. Cut for layering.',
    fabric: 'Ankara detail',
  },
  {
    id: 'adepa-bridal',
    name: 'Adepa Kente Bridal Gown',
    designerId: 'nkyinkyim',
    country: 'Ghana',
    city: 'Accra',
    category: 'Wedding',
    price: 3400,
    images: [IMG.bridal, IMG.hero],
    rating: 5.0,
    reviews: 41,
    availability: 'Custom-made',
    material: 'Handwoven kente & silk lining',
    sizes: ['Made to measure'],
    colours: ['Gold / Ivory'],
    production: '6–8 weeks',
    delivery: 'Worldwide, insured',
    verified: true,
    customisable: true,
    description:
      'A bridal commission in handwoven kente with a structured bodice, silk lining and detachable train. Includes two fittings in Accra or a virtual fitting studio.',
    fabric: 'Kente',
  },
  {
    id: 'little-adinkra',
    name: 'Little Adinkra Set',
    designerId: 'nkyinkyim',
    country: 'Ghana',
    city: 'Accra',
    category: 'Children',
    price: 380,
    images: [IMG.kids, IMG.women],
    rating: 4.9,
    reviews: 57,
    availability: 'Ready-made',
    material: 'Soft cotton wax print',
    sizes: ['2Y', '4Y', '6Y', '8Y'],
    colours: ['Amber', 'Green'],
    production: 'Ships in 48 hours',
    delivery: 'Ghana & international',
    verified: true,
    customisable: true,
    description:
      'A two-piece set for celebrations, with an adjustable waist and soft cotton lining. Designed to be handed down.',
    fabric: 'Ankara',
  },
  {
    id: 'dakar-boubou',
    name: 'Dakar Bazin Boubou',
    designerId: 'atelier-sahel',
    country: 'Senegal',
    city: 'Dakar',
    category: 'Women',
    price: 720,
    images: [IMG.women, IMG.accessories],
    rating: 4.8,
    reviews: 74,
    availability: 'Made-to-order',
    material: 'Bazin riche',
    sizes: ['S', 'M', 'L', 'XL'],
    colours: ['Ivory', 'Cobalt'],
    production: '10–14 days',
    delivery: 'Worldwide',
    verified: true,
    customisable: true,
    description:
      'A flowing grand boubou in starched bazin, with tonal embroidery at the neckline and wrist. Cut to order in Dakar.',
    fabric: 'Bazin',
  },
  {
    id: 'shweshwe-wrap',
    name: 'Shweshwe Wrap Dress',
    designerId: 'mokoena',
    country: 'South Africa',
    city: 'Johannesburg',
    category: 'Women',
    price: 980,
    images: [IMG.women, IMG.kente],
    rating: 4.7,
    reviews: 52,
    availability: 'Ready-made',
    material: 'Indigo-dyed shweshwe cotton',
    sizes: ['XS', 'S', 'M', 'L'],
    colours: ['Indigo', 'Rust'],
    production: 'Ships in 3–5 days',
    delivery: 'Worldwide',
    verified: true,
    customisable: false,
    description:
      'A true wrap dress in indigo shweshwe, with a self-tie waist and deep pockets. Cut for movement and everyday wear.',
    fabric: 'Shweshwe',
  },
  {
    id: 'maasai-overshirt',
    name: 'Maasai Shuka Overshirt',
    designerId: 'mokoena',
    country: 'Kenya',
    city: 'Nairobi',
    category: 'Men',
    price: 640,
    images: [IMG.street, IMG.men],
    rating: 4.6,
    reviews: 38,
    availability: 'Ready-made',
    material: 'Brushed cotton shuka',
    sizes: ['S', 'M', 'L', 'XL'],
    colours: ['Red / Blue', 'Sand'],
    production: 'Ships in 48 hours',
    delivery: 'Worldwide',
    verified: true,
    customisable: false,
    description:
      'An overshirt cut from Kenyan shuka cloth with a boxy shoulder and horn buttons. Designed in Johannesburg, made in Nairobi.',
    fabric: 'Kitenge',
  },
  {
    id: 'habesha-kemis',
    name: 'Habesha Kemis, Ceremony',
    designerId: 'habesha-threads',
    country: 'Ethiopia',
    city: 'Addis Ababa',
    category: 'Women',
    price: 1450,
    images: [IMG.bridal, IMG.kids],
    rating: 4.9,
    reviews: 66,
    availability: 'Custom-made',
    material: 'Handspun cotton & tilet embroidery',
    sizes: ['Made to measure'],
    colours: ['Ivory', 'Gold'],
    production: '4–6 weeks',
    delivery: 'Worldwide, insured',
    verified: true,
    customisable: true,
    description:
      'A ceremonial kemis in handspun cotton, with tilet embroidery at the hem and cuffs. Made to measure by hand-spinners and embroiderers in Addis.',
    fabric: 'Habesha cotton',
  },
  {
    id: 'bogolan-skirt',
    name: 'Bogolan Wrap Skirt',
    designerId: 'atelier-sahel',
    country: 'Mali',
    city: 'Bamako',
    category: 'Women',
    price: 410,
    images: [IMG.kente, IMG.accessories],
    rating: 4.8,
    reviews: 44,
    availability: 'Made-to-order',
    material: 'Hand-painted bogolan cotton',
    sizes: ['S', 'M', 'L', 'XL'],
    colours: ['Earth', 'Charcoal'],
    production: '7–10 days',
    delivery: 'Worldwide',
    verified: true,
    customisable: false,
    description:
      'A mid-length wrap skirt in hand-painted bogolan, finished with a leather tie. Each cloth carries its own pattern.',
    fabric: 'Bogolan',
  },
  {
    id: 'adire-scarf',
    name: 'Adire Silk Scarf',
    designerId: 'house-of-agbada',
    country: 'Nigeria',
    city: 'Abeokuta',
    category: 'Accessories',
    price: 180,
    images: [IMG.accessories, IMG.kente],
    rating: 4.7,
    reviews: 81,
    availability: 'Ready-made',
    material: 'Hand-dyed silk',
    sizes: ['One size'],
    colours: ['Indigo', 'Ecru'],
    production: 'Ships in 48 hours',
    delivery: 'Worldwide',
    verified: true,
    customisable: false,
    description:
      'A lightweight silk scarf dyed with indigo in Abeokuta, using resist techniques passed down through generations.',
    fabric: 'Adire',
  },
  {
    id: 'igba-wedding-agbada',
    name: 'Ìgbà Wedding Agbada',
    designerId: 'house-of-agbada',
    country: 'Nigeria',
    city: 'Lagos',
    category: 'Wedding',
    price: 2100,
    images: [IMG.men, IMG.bridal],
    rating: 5.0,
    reviews: 29,
    availability: 'Custom-made',
    material: 'Hand-embroidered brocade',
    sizes: ['Made to measure'],
    colours: ['Ivory / Gold', 'Burgundy / Gold'],
    production: '5–7 weeks',
    delivery: 'Worldwide, insured',
    verified: true,
    customisable: true,
    description:
      'A wedding commission with dense hand embroidery, cut and finished to measure in Lagos. Includes a matching cap and a virtual fitting.',
    fabric: 'Brocade',
  },
  {
    id: 'omo-ankara-set',
    name: 'Ọmọ Ankara Two-Piece',
    designerId: 'house-of-agbada',
    country: 'Nigeria',
    city: 'Lagos',
    category: 'Children',
    price: 320,
    images: [IMG.kids, IMG.street],
    rating: 4.8,
    reviews: 33,
    availability: 'Ready-made',
    material: 'Cotton wax print',
    sizes: ['3Y', '5Y', '7Y', '9Y'],
    colours: ['Amber', 'Indigo'],
    production: 'Ships in 48 hours',
    delivery: 'Worldwide',
    verified: true,
    customisable: true,
    description:
      'A celebration two-piece for children, in soft wax print with covered buttons and an elastic waist.',
    fabric: 'Ankara',
  },
];

export type TrendingEntry = {
  productId: string;
  rank: number;
  votes: number;
  label: string;
};

export const trending: TrendingEntry[] = [
  { productId: 'akosua-gown', rank: 1, votes: 3842, label: 'Most loved' },
  { productId: 'royal-agbada', rank: 2, votes: 3215, label: 'Most purchased' },
  { productId: 'adepa-bridal', rank: 3, votes: 2764, label: 'Bridal edit' },
  { productId: 'accra-hoodie', rank: 4, votes: 2190, label: 'Street pick' },
];

export type RunwayPost = {
  id: string;
  title: string;
  designerId: string;
  image: Picture;
  views: string;
  note: string;
  looks: string[];
};

export const runwayPosts: RunwayPost[] = [
  {
    id: 'kente-reimagined',
    title: 'Kente Reimagined — SS/26',
    designerId: 'nkyinkyim',
    image: IMG.runway,
    views: '12.4k',
    note: 'Nine looks, one loom. Nana Ama Boateng opens Accra Fashion Week with handwoven kente cut for the city.',
    looks: ['adepa-bridal', 'akosua-gown'],
  },
  {
    id: 'accra-after-dark',
    title: 'Accra After Dark',
    designerId: 'nkyinkyim',
    image: IMG.street,
    views: '8.1k',
    note: 'A night-market film shot in Jamestown. Street silhouettes in wax print and heavyweight fleece.',
    looks: ['accra-hoodie', 'omo-ankara-set'],
  },
  {
    id: 'bridal-edit',
    title: 'The Bridal Edit',
    designerId: 'habesha-threads',
    image: IMG.bridal,
    views: '6.7k',
    note: 'Handspun cotton, tilet embroidery and kente trains. A quiet study of ceremony.',
    looks: ['adepa-bridal', 'habesha-kemis'],
  },
  {
    id: 'lagos-to-the-world',
    title: 'Lagos to the World',
    designerId: 'house-of-agbada',
    image: IMG.men,
    views: '9.3k',
    note: 'House of Agbada takes embroidered ceremony from Surulere to the diaspora runway.',
    looks: ['royal-agbada', 'igba-wedding-agbada'],
  },
];

export const currencies = {
  GHS: { label: 'GH₵', rate: 1, name: 'Ghana cedi' },
  USD: { label: '$', rate: 0.065, name: 'US dollar' },
  GBP: { label: '£', rate: 0.051, name: 'Pound sterling' },
  EUR: { label: '€', rate: 0.06, name: 'Euro' },
} as const;

export type CurrencyCode = keyof typeof currencies;

export function formatPrice(ghs: number, code: CurrencyCode) {
  const { label, rate } = currencies[code];
  const value = Math.round(ghs * rate);
  return `${label} ${value.toLocaleString('en-US')}`;
}

export function designerById(id: string) {
  return designers.find((d) => d.id === id) ?? designers[0];
}

export function productById(id: string) {
  return products.find((p) => p.id === id);
}

export const orderMilestones = [
  'Order accepted',
  'Design approved',
  'Production started',
  'Quality check',
  'Dispatched',
  'Delivered',
];

export const reviewsSeed = [
  {
    name: 'Efua A.',
    city: 'Tema, Ghana',
    rating: 5,
    text: 'The fit is exactly as promised and the finishing is beautiful. Measurements were spot on.',
    date: 'Oct 2026',
  },
  {
    name: 'Kwame O.',
    city: 'London, UK',
    rating: 5,
    text: 'Ordered from the diaspora. Delivered in eleven days with tracking the whole way.',
    date: 'Sep 2026',
  },
  {
    name: 'Adjoa M.',
    city: 'Accra, Ghana',
    rating: 4,
    text: 'Lovely piece. I asked for a small change after the design approval and the designer accommodated it.',
    date: 'Aug 2026',
  },
];
