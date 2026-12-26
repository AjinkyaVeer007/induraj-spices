export type ProductId = 'turmeric' | 'coriander' | 'chilli' | 'garam_masala';

export type ProductInterest = 'Turmeric' | 'Coriander' | 'Chilli' | 'Garam Masala' | 'All';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: ProductId;
  interestValue: Exclude<ProductInterest, 'All'>;
  name: string;
  localName: string;
  tagline: string;
  packSize: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  theme: {
    accent: string;
    accentText: string;
    softBg: string;
    border: string;
    buttonBg: string;
    buttonHover: string;
    buttonText: string;
    dotColor: string;
  };
  specs: ProductSpec[];
  culinaryUses: string;
}

export const BRAND = {
  name: 'Induraj Food Products',
  crestMotto: 'Where Purity Rules',
  heroTagline: 'Purity You Can Trust, Flavor You Can Taste.',
  footerTrustLine: 'Trusted For Quality & Purity',
  gstn: '27CDIPD4328R1Z2',
  phoneDisplay: '+91 74990 08797',
  phoneHref: 'tel:+917499008797',
  whatsappHref: 'https://wa.me/917499008797',
  email: 'indurajfood@gmail.com',
  emailHref: 'mailto:indurajfood@gmail.com',
  officeAddress:
    '249/B, Shop No. 1, At Post Bhar Jahagir, Tq. Risod, Dist. Washim – 444506, Maharashtra, India',
  factoryAddress:
    'Survey No. 225, Siddheshwar Village, Savangi Phata, Tq. Aundha Nagnath, Dist. Hingoli – 431513, Maharashtra, India',
};

export const COMPANY_COPY = {
  overview:
    'Induraj Food Products is a progressive and reliable food manufacturing company committed to delivering premium-quality and export-grade food products. We specialize in producing high-quality spices, processed foods, and innovative value-added products. Our manufacturing processes follow strict hygiene standards aligned with modern food safety practices to ensure purity, taste, and consistency.',
  vision:
    'To become a trusted and leading food brand in both domestic and international markets.',
  mission:
    'Delivering safe, hygienic, and high-quality food products while continuously developing innovative and value-added food solutions that meet evolving customer needs. We build and maintain strong sourcing of premium quality raw materials, with a focus on taking Indian food products to the global market and showcasing their authenticity and excellence worldwide.',
};

export const PRODUCTS: ProductItem[] = [
  {
    id: 'turmeric',
    interestValue: 'Turmeric',
    name: 'Turmeric Powder',
    localName: 'Haldi',
    tagline: 'Health in Every Pinch',
    packSize: '20 kg Net Weight (Bulk / Export Pack)',
    description:
      'Pure Turmeric Powder with rich color and traditional taste, perfect for everyday cooking. Processed with care to ensure premium quality and long-lasting freshness.',
    highlights: [
      '100% Pure',
      'No Artificial Color / No Added Colors',
      'Natural Ingredients',
      'Premium Quality',
    ],
    image: '/images/turmeric-powder.jpg',
    imageAlt:
      'Finely ground golden Induraj Turmeric Powder in a ceramic bowl alongside whole dried turmeric rhizomes',
    theme: {
      accent: '#D99B1E',
      accentText: '#8A5C04',
      softBg: '#FAF1DC',
      border: '#E5CFA0',
      buttonBg: '#D99B1E',
      buttonHover: '#BD8412',
      buttonText: '#231A14',
      dotColor: '#D99B1E',
    },
    specs: [
      { label: 'Product Name', value: 'Pure Turmeric Powder' },
      { label: 'Pack Format', value: '20 kg Net Weight — Bulk / Export Pack' },
      { label: 'Dietary Mark', value: '100% Vegetarian' },
      { label: 'Color & Purity', value: 'Natural golden color, no added colors' },
      { label: 'Ingredients', value: '100% pure whole dried turmeric, finely milled' },
      { label: 'Storage Guidance', value: 'Store in a cool, dry place away from moisture' },
    ],
    culinaryUses:
      'Ideal for commercial kitchens, spice blenders, food manufacturers, and everyday culinary formulations requiring rich natural golden hue and earthy warmth.',
  },
  {
    id: 'coriander',
    interestValue: 'Coriander',
    name: 'Coriander Powder',
    localName: 'Dhania',
    tagline: 'Pure Coriander, Perfect Taste',
    packSize: '20 kg Net Weight (Bulk / Export Pack)',
    description:
      'Pure Coriander Powder with rich aroma and natural flavor, perfect for everyday cooking, carefully processed to ensure premium quality and long-lasting freshness.',
    highlights: [
      'Ideal for Cooking and Seasoning',
      'No Additives or Preservatives',
      'Rich Aroma and Flavor',
      '100% Pure and Natural',
    ],
    image: '/images/coriander-powder.jpg',
    imageAlt:
      'Freshly milled Induraj Coriander Powder in a deep green stoneware bowl beside whole coriander seeds',
    theme: {
      accent: '#164A2E',
      accentText: '#164A2E',
      softBg: '#EBF2EE',
      border: '#B9CFC2',
      buttonBg: '#164A2E',
      buttonHover: '#103722',
      buttonText: '#FFFFFF',
      dotColor: '#164A2E',
    },
    specs: [
      { label: 'Product Name', value: 'Pure Coriander Powder' },
      { label: 'Pack Format', value: '20 kg Net Weight — Bulk / Export Pack' },
      { label: 'Dietary Mark', value: '100% Vegetarian' },
      { label: 'Additives', value: 'No additives or preservatives' },
      { label: 'Ingredients', value: '100% pure whole coriander seeds, aroma-retained milling' },
      { label: 'Storage Guidance', value: 'Keep tightly sealed in a cool, dry warehouse environment' },
    ],
    culinaryUses:
      'Suited for wholesale spice distributors, gravy and masala manufacturers, and HoReCa kitchens seeking warm citrusy aroma and balanced natural flavor.',
  },
  {
    id: 'chilli',
    interestValue: 'Chilli',
    name: 'Chilli Powder',
    localName: 'Laal Mirch',
    tagline: 'Spice That Speaks Flavour',
    packSize: '20 kg Net Weight (Bulk / Export Pack)',
    description:
      'Pure Chilli Powder with vibrant natural color and bold spicy taste, perfect for everyday cooking. Carefully processed to ensure premium quality, rich aroma, and long-lasting freshness.',
    highlights: [
      '100% Pure',
      'Strong Natural Color',
      'No Artificial Color',
      'Premium Quality',
    ],
    image: '/images/chilli-powder.jpg',
    imageAlt:
      'Vibrant natural crimson Induraj Chilli Powder in a matte ivory ceramic bowl with sun-dried whole red chillies',
    theme: {
      accent: '#B8251E',
      accentText: '#941C16',
      softBg: '#F9E9E7',
      border: '#E5BDB8',
      buttonBg: '#B8251E',
      buttonHover: '#941C16',
      buttonText: '#FFFFFF',
      dotColor: '#B8251E',
    },
    specs: [
      { label: 'Product Name', value: 'Pure Chilli Powder' },
      { label: 'Pack Format', value: '20 kg Net Weight — Bulk / Export Pack' },
      { label: 'Dietary Mark', value: '100% Vegetarian' },
      { label: 'Color & Purity', value: 'Strong natural crimson color, no artificial color' },
      { label: 'Ingredients', value: '100% pure sun-dried red chillies, finely milled' },
      { label: 'Storage Guidance', value: 'Store sealed away from direct sunlight and humidity' },
    ],
    culinaryUses:
      'Formulated for bold heat and rich natural color across food processing plants, catering operations, snack seasoning units, and retail repacking.',
  },
  {
    id: 'garam_masala',
    interestValue: 'Garam Masala',
    name: 'Garam Masala',
    localName: 'Garam Masala',
    tagline: 'Royal Aroma, Authentic Blend',
    packSize: '20 kg Net Weight (Bulk / Export Pack)',
    description:
      'Authentic Garam Masala crafted from a balanced blend of aromatic whole Indian spices, freshly milled for rich warmth, deep fragrance, and consistent traditional flavor.',
    highlights: [
      'Rich Aromatic Spice Blend',
      'No Artificial Colors or Preservatives',
      'Freshly Roasted & Milled',
      'Premium Export Quality',
    ],
    image: '/images/garam-masala.png',
    imageAlt:
      'Aromatic freshly ground Induraj Garam Masala in a rustic clay bowl surrounded by whole spices including cloves, cinnamon, cardamom, and star anise',
    theme: {
      accent: '#6E3F26',
      accentText: '#56301B',
      softBg: '#F4ECE6',
      border: '#D8C1B2',
      buttonBg: '#6E3F26',
      buttonHover: '#56301B',
      buttonText: '#FFFFFF',
      dotColor: '#6E3F26',
    },
    specs: [
      { label: 'Product Name', value: 'Authentic Garam Masala' },
      { label: 'Pack Format', value: '20 kg Net Weight — Bulk / Export Pack' },
      { label: 'Dietary Mark', value: '100% Vegetarian' },
      { label: 'Additives', value: 'No artificial colors, fillers, or preservatives' },
      { label: 'Ingredients', value: 'Balanced blend of hand-selected whole aromatic spices' },
      { label: 'Storage Guidance', value: 'Keep tightly sealed in a cool, dry place to lock in aroma' },
    ],
    culinaryUses:
      'Ideal for HoReCa kitchens, catering operations, ready-to-cook food manufacturers, and wholesale spice distributors seeking authentic finishing warmth and rich aroma.',
  }
];

export const QUALITY_PILLARS = [
  {
    title: 'Strict Hygiene & Food Safety',
    description:
      'Every processing stage follows disciplined hygiene controls aligned with modern food safety practices from raw cleaning to sealed packing.',
    icon: 'shield' as const,
  },
  {
    title: 'Premium Raw Material Sourcing',
    description:
      'Strong, direct relationships for selecting clean, sound whole spices ensure purity and authentic Indian origin before grinding begins.',
    icon: 'sprout' as const,
  },
  {
    title: 'Consistent Color & Aroma',
    description:
      'Careful milling preserves natural oils, traditional taste, and vivid un-dyed color from the first batch to the last.',
    icon: 'sparkles' as const,
  },
  {
    title: 'Export-Grade 20 kg Packaging',
    description:
      'Moisture-protective, clean bulk 20 kg net weight packs designed to retain aroma and withstand domestic and international transit.',
    icon: 'package' as const,
  },
  {
    title: 'Domestic & Global Supply Readiness',
    description:
      'Built to serve Indian wholesalers, food processors, and global export buyers with dependable scheduling and responsive direct support.',
    icon: 'globe' as const,
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Quality & Sourcing', href: '#quality' },
  { label: 'Contact', href: '#contact' },
];

export const QUANTITY_OPTIONS = [
  'Sample Request',
  '100 kg – 500 kg (5–25 packs)',
  '500 kg – 2,000 kg (25–100 packs)',
  '2 MT – 10 MT (100–500 packs)',
  'Full Container / Export Order',
  'Custom Requirement',
];
