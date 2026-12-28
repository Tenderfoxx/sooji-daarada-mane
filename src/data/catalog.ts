export type CollectionSlug =
  | 'all'
  | 'lambani-sarees'
  | 'kasuti-sarees'
  | 'ilkal-heritage'
  | 'blouses-suits'
  | 'jewelry-potlis';

export type ColorFamily =
  | 'Black & Charcoal'
  | 'Crimson & Rust'
  | 'Ivory & Khadi'
  | 'Indigo & Blue'
  | 'Ochre & Gold'
  | 'Emerald & Teal'
  | 'Rose & Plum';

export interface CollectionMeta {
  slug: Exclude<CollectionSlug, 'all'>;
  title: string;
  kannadaTitle: string;
  subtitle: string;
  description: string;
  priceRange: string;
  pieceCount: string;
  craftOrigin: string;
  image: string;
  fallbackImage: string;
  objectPosition?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  collection: Exclude<CollectionSlug, 'all'>;
  collectionLabel: string;
  price: number;
  boutiqueValuation: number;
  craftTechnique:
    | 'Sandur Lambani'
    | 'Kasuti Handwork'
    | 'Ilkal & Lambani'
    | 'Kalamkari–Lambani Fusion'
    | 'Tribal Mirrorwork';
  fabric: string;
  blouseIncluded: string;
  artisanHours: string;
  origin: string;
  badge?: string;
  featured?: boolean;
  isNewArrival?: boolean;
  isOneOfAKind?: boolean;
  isLastOne?: boolean;
  hasStitchedBlouse?: boolean;
  stockLeft: number;
  colorFamily: ColorFamily;
  image: string;
  secondaryImage?: string;
  fallbackImage: string;
  objectPosition?: string;
  description: string;
  storyNote: string;
  careInstructions: string[];
  dimensions: string;
  colors: string[];
}

export const BRAND_CONTACT = {
  brandName: 'Sooji Daarada Mane',
  kannadaName: 'ಸೂಜಿ ದಾರದ ಮನೆ',
  logoUrl:
    'https://soojidaara.in/cdn/shop/files/Sooji_Daara_Logo_81074b88-0d18-4d49-a98e-84b436c702d8.png?v=1713863557',
  meaning: 'The House of Needle & Thread',
  tagline: 'Soul of Tribe · Sandur, Karnataka',
  phoneDisplay: '+91 79759 10749',
  phoneRaw: '917975910749',
  email: 'soojidaaradamane@gmail.com',
  address: 'Ward No. 1, Palace Area, Ballari Road, Sandur, Karnataka 583119, India',
  instagramUrl: 'https://www.instagram.com/soojidaara_sandur/',
  instagramHandle: '@soojidaara_sandur',
  facebookUrl: 'https://www.facebook.com/soojidaaradamane',
  founderSteward: 'Nirmala & the Sandur Artisan Collective',
};

export const COLOR_SWATCHES: { name: ColorFamily; hex: string }[] = [
  { name: 'Black & Charcoal', hex: '#161616' },
  { name: 'Crimson & Rust', hex: '#8F1D21' },
  { name: 'Ivory & Khadi', hex: '#EFECE6' },
  { name: 'Indigo & Blue', hex: '#1F3B63' },
  { name: 'Ochre & Gold', hex: '#C8962E' },
  { name: 'Emerald & Teal', hex: '#175B58' },
  { name: 'Rose & Plum', hex: '#9E3261' },
];

export const COLLECTIONS: CollectionMeta[] = [
  {
    slug: 'lambani-sarees',
    title: 'Lambani Sarees',
    kannadaTitle: 'ಲಂಬಾಣಿ ಸೀರೆಗಳು',
    subtitle: 'GI-Tagged Sandur Needlecraft',
    description:
      'Handwoven Ilkal cotton and silk-border drapes elevated by days of freehand Sandur Lambani stitchwork and hand-caged shisha mirrors.',
    priceRange: 'From ₹14,000',
    pieceCount: 'Signature Archive',
    craftOrigin: 'Sandur, Karnataka (GI 134)',
    image: 'https://soojidaara.in/cdn/shop/files/DSC00076.jpg?v=1772876164',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/DSC00147.jpg?v=1772876147',
    objectPosition: 'center 16%',
  },
  {
    slug: 'kasuti-sarees',
    title: 'Kasuti Silks',
    kannadaTitle: 'ಕಸೂತಿ ರೇಷ್ಮೆ ಸೀರೆಗಳು',
    subtitle: 'Reversible Counted-Thread Heirlooms',
    description:
      'Kanjivaram and Molkalmuru pure silks hand-embroidered with ancient Karnataka Kasuti geometry, worked without knots and identical on both faces.',
    priceRange: 'From ₹15,000',
    pieceCount: 'Bridal & Heirloom',
    craftOrigin: 'Dharwad & Kanjivaram',
    image: 'https://soojidaara.in/cdn/shop/files/Mustard_Saree_Studio_Portrait.png?v=1796643110',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/Elegant_Magenta_Saree_Portrait.png?v=1796725655',
    objectPosition: 'center 14%',
  },
  {
    slug: 'ilkal-heritage',
    title: 'Ilkal Heritage',
    kannadaTitle: 'ಇಳಕಲ್ ಕೈಮಗ್ಗ',
    subtitle: 'Tope Teni Pit-Loom Confluence',
    description:
      'North Karnataka Ilkal handloom cottons woven with crimson temple borders and hand-joined Tope Teni pallus illuminated by tribal embroidery.',
    priceRange: 'From ₹16,000',
    pieceCount: 'Handloom Editions',
    craftOrigin: 'Ilkal & Sandur, Karnataka',
    image: 'https://soojidaara.in/cdn/shop/files/DSC00287.jpg?v=1772876047',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/WhatsApp_Image_2026-12-13_at_18.23.59_1.jpg?v=1797230727',
    objectPosition: 'center 16%',
  },
  {
    slug: 'blouses-suits',
    title: 'Blouses & Suits',
    kannadaTitle: 'ಕುಪ್ಪಸ ಮತ್ತು ಉಡುಗೆ',
    subtitle: 'Kalamkari Fusion & Ready-to-Wear',
    description:
      'Tailored ready-to-wear Lambani blouses, Kalamkari-Lambani fusions, and hand-embroidered blouse lengths crafted in Sandur.',
    priceRange: 'From ₹3,200',
    pieceCount: 'Atelier Separates',
    craftOrigin: 'Sandur Craft Studio',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4741.jpg?v=1796992438',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/IMG_4737.jpg?v=1796992965',
    objectPosition: 'center 22%',
  },
  {
    slug: 'jewelry-potlis',
    title: 'Jewelry & Potlis',
    kannadaTitle: 'ಆಭರಣ ಮತ್ತು ಪೋಟ್ಲಿ',
    subtitle: 'Shisha Mirrors, Cowries & Coinwork',
    description:
      'Hand-strung Banjara tribal neckpieces with vintage coins and cowries alongside mirror-embroidered denim and cotton festive potlis.',
    priceRange: 'From ₹950',
    pieceCount: 'Tribal Adornments',
    craftOrigin: 'Sandur Banjara Artisans',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4865.jpg?v=1797246446',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/IMG_4762.jpg?v=1796894274',
    objectPosition: 'center center',
  },
];

// 20 Unique Real Products — 100% Real Full-Res soojidaara.in Photography, Zero AI, Zero Duplicate Primaries
export const PRODUCTS: Product[] = [
  // === LAMBANI SAREES (5) ===
  {
    id: 'sdm-ls-01',
    slug: 'obsidian-cotton-lambani-silk-pallu',
    name: 'Obsidian Cotton Lambani Embroidered Saree',
    collection: 'lambani-sarees',
    collectionLabel: 'Lambani Sarees',
    price: 19500,
    boutiqueValuation: 26500,
    craftTechnique: 'Sandur Lambani',
    fabric: 'Handloom Cotton Body · Pure Silk Pallu & Traditional Woven Border',
    blouseIncluded: 'Matching hand-embroidered running blouse piece (0.9m)',
    artisanHours: '84 Hours · 3 Master Artisans',
    origin: 'Sandur, Karnataka',
    featured: true,
    isNewArrival: true,
    isOneOfAKind: true,
    isLastOne: true,
    stockLeft: 1,
    colorFamily: 'Black & Charcoal',
    image: 'https://soojidaara.in/cdn/shop/files/DSC00076.jpg?v=1772876164',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/IMG_4548.jpg?v=1797074589',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/DSC00092.jpg?v=1772876157',
    objectPosition: 'center 16%',
    description:
      'Deep charcoal-black handwoven cotton contrasted against luminous crimson, cobalt, and saffron Lambani medallions across the shoulder and pallu, anchored by a traditional madder-red woven silk border.',
    storyNote:
      'Every floral and geometric motif is hand-counted without printed stencils, reflecting generations of nomadic Banjara visual memory preserved in Sandur.',
    careInstructions: [
      'Dry clean recommended for long-term silk luster and thread vibrancy.',
      'Or gently hand wash separately in cold water using mild silk detergent.',
      'Do not soak, scrub, or wring; dry strictly in cool shade.',
      'Store wrapped in breathable unbleached muslin or soft cotton.',
    ],
    dimensions: 'Length 5.5 m · Width 1.15 m · Unstitched Blouse 0.9 m',
    colors: ['#161414', '#8B2320', '#1F4E79'],
  },
  {
    id: 'sdm-ls-02',
    slug: 'plum-marigold-striped-lambani-saree',
    name: 'Plum & Marigold Cotton Lambani Saree',
    collection: 'lambani-sarees',
    collectionLabel: 'Lambani Sarees',
    price: 19500,
    boutiqueValuation: 26000,
    craftTechnique: 'Sandur Lambani',
    fabric: 'Handwoven Cotton · Silk Pallu & Temple Border',
    blouseIncluded: 'Coordinated Lambani-detailed blouse piece included',
    artisanHours: '78 Hours · 2 Master Artisans',
    origin: 'Sandur, Karnataka',
    featured: true,
    isNewArrival: true,
    isOneOfAKind: true,
    isLastOne: true,
    stockLeft: 1,
    colorFamily: 'Rose & Plum',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4567.jpg?v=1797075464',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/IMG_4563.jpg?v=1797075461',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/DSC00165.jpg?v=1772876147',
    objectPosition: 'center 20%',
    description:
      'Regal plum and sunlit marigold handloom cotton illuminated by jewel-like Lambani stitch geometry and an heirloom silk pallu engineered to drape effortlessly from morning ceremonies to evening gatherings.',
    storyNote:
      'Hand-dyed plum and saffron threads reflect the celebratory festive palette of Sandur Banjara artistry.',
    careInstructions: [
      'Dry clean recommended to preserve silk pallu crispness.',
      'Steam iron on reverse over embroidery at low setting.',
      'Store folded in soft white muslin away from direct sunlight.',
    ],
    dimensions: 'Length 5.5 m · Width 1.15 m · Blouse Piece 0.9 m',
    colors: ['#5B2753', '#D9A426', '#7C1D1A'],
  },
  {
    id: 'sdm-ls-03',
    slug: 'monochrome-checkered-lambani-saree',
    name: 'Monochrome Checkered Cotton Lambani Saree',
    collection: 'lambani-sarees',
    collectionLabel: 'Lambani Sarees',
    price: 14000,
    boutiqueValuation: 19500,
    craftTechnique: 'Sandur Lambani',
    fabric: 'Breathable Handloom Cotton · Rich Silk Pallu & Border',
    blouseIncluded: 'Matching unstitched cotton blouse piece with border',
    artisanHours: '56 Hours · Hand-stitched in Sandur',
    origin: 'Sandur, Karnataka',
    featured: true,
    isOneOfAKind: true,
    isLastOne: true,
    stockLeft: 1,
    colorFamily: 'Black & Charcoal',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4527.jpg?v=1797063842',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/IMG_4220.jpg?v=1796817656',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/DSC00192.jpg?v=1772876139',
    objectPosition: 'center 18%',
    description:
      'Graphic ivory-and-charcoal woven cotton paired with crisp geometric Lambani needlecraft and contrasting woven silk borders.',
    storyNote:
      'Minimal monochromatic checks balanced with vibrant hand-counted Sandur embroidery.',
    careInstructions: [
      'Dry clean or cold gentle hand wash separately.',
      'Dry flat in shade; never wring embroidered pallu.',
      'Iron reverse side on medium cotton heat.',
    ],
    dimensions: 'Length 5.5 m · Width 1.14 m · Blouse Piece 0.85 m',
    colors: ['#181818', '#F2EEE8', '#8F1D21'],
  },
  {
    id: 'sdm-ls-04',
    slug: 'royal-plum-gold-lambani-saree',
    name: 'Royal Plum & Gold Studio Lambani Saree',
    collection: 'lambani-sarees',
    collectionLabel: 'Lambani Sarees',
    price: 18500,
    boutiqueValuation: 24500,
    craftTechnique: 'Sandur Lambani',
    fabric: 'Handloom Cotton · Woven Gold Border & Dense Lambani Pallu',
    blouseIncluded: 'Matching unstitched cotton blouse piece',
    artisanHours: '74 Hours · Hand-stitched in Sandur',
    origin: 'Sandur, Karnataka',
    featured: true,
    isNewArrival: true,
    isOneOfAKind: true,
    stockLeft: 1,
    colorFamily: 'Rose & Plum',
    image: 'https://soojidaara.in/cdn/shop/files/DSC00147.jpg?v=1772876147',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/DSC00165.jpg?v=1772876147',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/DSC00241.jpg?v=1772876132',
    objectPosition: 'center 16%',
    description:
      'Jewel-toned royal plum handloom cotton illuminated by sunlit golden-mustard Lambani geometric embroidery along the drape and grand pallu.',
    storyNote:
      'Photographed in natural Sandur studio light to reveal the unmistakable sheen of freehand Banjara needlecraft.',
    careInstructions: [
      'Dry clean recommended to preserve thread vibrancy.',
      'Dry strictly in shade and store folded in unbleached muslin.',
    ],
    dimensions: 'Length 5.5 m · Width 1.15 m · Blouse Piece 0.9 m',
    colors: ['#5B224B', '#D9A426', '#8F1D21'],
  },
  {
    id: 'sdm-ls-05',
    slug: 'crimson-horizon-lambani-saree',
    name: 'Crimson & Indigo Lambani Border Saree',
    collection: 'lambani-sarees',
    collectionLabel: 'Lambani Sarees',
    price: 14000,
    boutiqueValuation: 19000,
    craftTechnique: 'Sandur Lambani',
    fabric: 'Handloom Cotton · Woven Silk Pallu & Temple Border',
    blouseIncluded: 'Matching blouse piece with embroidered sleeve detail',
    artisanHours: '60 Hours · Hand-stitched in Sandur',
    origin: 'Sandur, Karnataka',
    stockLeft: 1,
    isOneOfAKind: true,
    colorFamily: 'Crimson & Rust',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4208.jpg?v=1796816902',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/IMG_4212.jpg?v=1796816902',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/DSC00277.jpg?v=1772876123',
    objectPosition: 'center 18%',
    description:
      'Rich handloom cotton anchored by bold geometric Lambani diamonds along the drape and a richly bordered silk pallu.',
    storyNote:
      'Woven in the auspicious festive hues of North Karnataka, elevated entirely by hand.',
    careInstructions: [
      'Dry clean recommended for first three wears.',
      'Do not bleach or wring; dry strictly in shade.',
    ],
    dimensions: 'Length 5.5 m · Width 1.15 m · Blouse Piece 0.9 m',
    colors: ['#9B1E1B', '#1F3B63', '#D9A12B'],
  },

  // === KASUTI SAREES (6 LUMINOUS, JEWEL-TONED, ZERO-DULLNESS EDITIONS) ===
  {
    id: 'sdm-ks-01',
    slug: 'rani-pink-kanjivaram-silk-kasuti-saree',
    name: 'Rani Pink Kanjivaram Silk Kasuti Saree',
    collection: 'kasuti-sarees',
    collectionLabel: 'Kasuti Silks',
    price: 46000,
    boutiqueValuation: 62000,
    craftTechnique: 'Kasuti Handwork',
    fabric: 'Pure Heavyweight Kanjivaram Silk · Reversible Kasuti Motifs',
    blouseIncluded: 'Pure Kanjivaram silk blouse fabric included',
    artisanHours: '136 Hours · Grand Heirloom Commission',
    origin: 'Kanjivaram Weave · Karnataka Kasuti',
    featured: true,
    isNewArrival: true,
    isOneOfAKind: true,
    isLastOne: true,
    stockLeft: 1,
    colorFamily: 'Rose & Plum',
    image: 'https://soojidaara.in/cdn/shop/files/Elegant_Magenta_Saree_Portrait.png?v=1796725655',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/IMG_4272.jpg?v=1796880494',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/EmbroideredSareeStudioPortrait.png?v=1796880429',
    objectPosition: 'center 14%',
    description:
      'Luminous rani-magenta mulberry Kanjivaram silk embroidered with archival Gavanti and Murgi Kasuti stitches in ivory and antique gold, crafted to be passed down as a generational heirloom.',
    storyNote:
      'Kasuti derives from Kai (hand) and Suti (cotton thread), a counted-thread art form dating back to the Chalukya era.',
    careInstructions: [
      'Dry clean only.',
      'Store separately wrapped in clean cotton away from moisture and perfumes.',
    ],
    dimensions: 'Length 5.5 m · Width 1.18 m · Silk Blouse Piece 0.9 m',
    colors: ['#A82857', '#C29B57', '#F6F1E9'],
  },
  {
    id: 'sdm-ks-02',
    slug: 'yellow-molkalmuru-silk-kasuti-saree',
    name: 'Saffron Gold Molkalmuru Silk Kasuti Saree',
    collection: 'kasuti-sarees',
    collectionLabel: 'Kasuti Silks',
    price: 38500,
    boutiqueValuation: 51000,
    craftTechnique: 'Kasuti Handwork',
    fabric: 'Authentic Molkalmuru Pure Silk · Emerald Temple Border & Kasuti',
    blouseIncluded: 'Matching Molkalmuru silk blouse piece',
    artisanHours: '112 Hours · Karnataka Dual GI Craft',
    origin: 'Molkalmuru & Dharwad, Karnataka',
    featured: true,
    isNewArrival: true,
    isOneOfAKind: true,
    stockLeft: 1,
    colorFamily: 'Ochre & Gold',
    image: 'https://soojidaara.in/cdn/shop/files/Mustard_Saree_Studio_Portrait.png?v=1796643110',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/MustardSareeStudioPortrait.png?v=1796718719',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/MustardSareeStudioPortrait.png?v=1796718719',
    objectPosition: 'center 14%',
    description:
      'Radiant turmeric-saffron Molkalmuru silk from Chitradurga district, framed by a deep emerald-green temple border and united with meticulous Karnataka Kasuti handwork.',
    storyNote:
      'Unites two of Karnataka’s most treasured Geographical Indication textiles in a single celebratory weave.',
    careInstructions: [
      'Dry clean only.',
      'Wrap in soft cotton cloth; avoid hanging on wire hangers.',
    ],
    dimensions: 'Length 5.5 m · Width 1.16 m · Blouse Piece 0.9 m',
    colors: ['#D6A12A', '#135B46', '#7C1D1A'],
  },
  {
    id: 'sdm-ks-03',
    slug: 'off-white-kanjivaram-silk-kasuti-saree',
    name: 'Ivory & Jewel Temple Kanjivaram Silk Kasuti Saree',
    collection: 'kasuti-sarees',
    collectionLabel: 'Kasuti Silks',
    price: 46000,
    boutiqueValuation: 61500,
    craftTechnique: 'Kasuti Handwork',
    fabric: 'Pure Mulberry Kanjivaram Silk · Crimson & Lime Temple Pallu',
    blouseIncluded: 'Pure Kanjivaram silk blouse piece included',
    artisanHours: '132 Hours · Grand Bridal Heirloom',
    origin: 'Kanjivaram Weave · Karnataka Kasuti',
    featured: true,
    isNewArrival: true,
    isOneOfAKind: true,
    isLastOne: true,
    stockLeft: 1,
    colorFamily: 'Ivory & Khadi',
    image: 'https://soojidaara.in/cdn/shop/files/EmbroideredSareeStudioPortrait.png?v=1796880429',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/IMG_4272.jpg?v=1796880494',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/Elegant_Magenta_Saree_Portrait.png?v=1796725655',
    objectPosition: 'center 14%',
    description:
      'Luminous unbleached ivory Kanjivaram silk ignited by a vivid magenta, lime-emerald, and antique-gold temple border, hand-stitched with reversible Karnataka Kasuti motifs throughout.',
    storyNote:
      'Worked entirely without knots so the reverse of the silk remains as immaculate as the ceremonial face.',
    careInstructions: [
      'Dry clean only.',
      'Refold along alternate creases every few months in soft white cotton.',
    ],
    dimensions: 'Length 5.5 m · Width 1.18 m · Pure Silk Blouse 0.9 m',
    colors: ['#F5EFE4', '#B6235E', '#628B35'],
  },
  {
    id: 'sdm-ks-04',
    slug: 'royal-cobalt-semi-silk-kasuti-saree',
    name: 'Royal Cobalt & Magenta Semi Silk Kasuti Saree',
    collection: 'kasuti-sarees',
    collectionLabel: 'Kasuti Silks',
    price: 23000,
    boutiqueValuation: 31000,
    craftTechnique: 'Kasuti Handwork',
    fabric: 'Lustrous Royal Blue Semi Silk · Hot-Pink Temple Border & Striped Pallu',
    blouseIncluded: 'Coordinated semi-silk blouse piece included',
    artisanHours: '82 Hours · Hand-counted Kasuti',
    origin: 'Dharwad & Sandur, Karnataka',
    featured: true,
    isNewArrival: true,
    isOneOfAKind: true,
    stockLeft: 1,
    colorFamily: 'Indigo & Blue',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4347.jpg?v=1796890627',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/IMG_4323.jpg?v=1796890799',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/IMG_4323.jpg?v=1796890799',
    objectPosition: 'center 12%',
    description:
      'Electric royal-cobalt silk contrasted with a jubilant hot-pink border and crisp striped pallu, alive with sharply counted white and gold Kasuti sacred geometry.',
    storyNote:
      'Vibrant festive saturation designed to catch evening light without heavy metallic stiffness.',
    careInstructions: [
      'Dry clean recommended.',
      'Steam lightly on reverse over counted motifs.',
    ],
    dimensions: 'Length 5.5 m · Width 1.15 m · Blouse Piece 0.9 m',
    colors: ['#1644A8', '#D1266E', '#F4EEE4'],
  },
  {
    id: 'sdm-ks-05',
    slug: 'dark-blue-semi-silk-kasuti-saree',
    name: 'Midnight Sapphire & Coral Semi Silk Kasuti Saree',
    collection: 'kasuti-sarees',
    collectionLabel: 'Kasuti Silks',
    price: 19000,
    boutiqueValuation: 25500,
    craftTechnique: 'Kasuti Handwork',
    fabric: 'Fluid Semi Silk · Coral-Red Pallu & Reversible Kasuti',
    blouseIncluded: 'Matching unstitched blouse piece',
    artisanHours: '68 Hours · Hand-counted Kasuti',
    origin: 'Karnataka Artisan Collective',
    isOneOfAKind: true,
    stockLeft: 1,
    colorFamily: 'Indigo & Blue',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4323.jpg?v=1796890799',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/IMG_4325.jpg?v=1796890799',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/IMG_4347.jpg?v=1796890627',
    objectPosition: 'center 14%',
    description:
      'Deep sapphire-indigo semi silk paired with a striking coral-vermilion pallu and miniature Kasuti chariot and lotus motifs counted straight onto the weave.',
    storyNote:
      'Classic indigo tones echo traditional botanical vat dyes of the Deccan plateau.',
    careInstructions: [
      'Dry clean recommended.',
      'Store in soft cotton cloth away from direct heat.',
    ],
    dimensions: 'Length 5.5 m · Width 1.15 m · Blouse Piece 0.85 m',
    colors: ['#192844', '#D94B38', '#F4EEE4'],
  },
  {
    id: 'sdm-ks-06',
    slug: 'peacock-teal-cotton-kasuti-saree',
    name: 'Peacock Teal & Crimson Cotton Kasuti Saree',
    collection: 'kasuti-sarees',
    collectionLabel: 'Kasuti Silks',
    price: 15000,
    boutiqueValuation: 20500,
    craftTechnique: 'Kasuti Handwork',
    fabric: 'Handloom Peacock Teal Cotton · Crimson & Silver-Grey Pallu',
    blouseIncluded: 'Matching handloom cotton blouse piece included',
    artisanHours: '58 Hours · Hand-counted Kasuti',
    origin: 'Dharwad & Sandur, Karnataka',
    stockLeft: 2,
    colorFamily: 'Emerald & Teal',
    image: 'https://soojidaara.in/cdn/shop/files/WhatsAppImage2026-12-04at11.11.36_1.jpg?v=1796710299',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/IMG_4302.jpg?v=1796886745',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/IMG_4302.jpg?v=1796886745',
    objectPosition: 'center 16%',
    description:
      'Saturated peacock-teal handloom cotton framed by a jewel-crimson pallu and crisp multi-hued Kasuti geometric motifs designed for effortless all-day grace.',
    storyNote:
      'Breathable North Karnataka cotton elevates traditional counted-thread Kasuti into a luminous daytime heirloom.',
    careInstructions: [
      'Dry clean recommended for first wash.',
      'Gentle cold hand wash thereafter; dry strictly in shade.',
    ],
    dimensions: 'Length 5.5 m · Width 1.15 m · Blouse Piece 0.9 m',
    colors: ['#125B64', '#A61F28', '#D9DCE0'],
  },

  // === ILKAL HERITAGE (4) ===
  {
    id: 'sdm-il-01',
    slug: 'red-ilkal-cotton-saree-stitched-blouse',
    name: 'Sindoor Red Ilkal Cotton Saree with Stitched Blouse',
    collection: 'ilkal-heritage',
    collectionLabel: 'Ilkal Heritage',
    price: 18000,
    boutiqueValuation: 24500,
    craftTechnique: 'Ilkal & Lambani',
    fabric: 'Authentic Handloom Ilkal Cotton · Pure Silk Border · Stitched Lambani Blouse',
    blouseIncluded: 'Includes ready-to-wear hand-embroidered Lambani blouse (adjustable margins)',
    artisanHours: '72 Hours · Loom + Hand Embroidery',
    origin: 'Ilkal & Sandur, Karnataka',
    featured: true,
    isNewArrival: true,
    isOneOfAKind: true,
    isLastOne: true,
    hasStitchedBlouse: true,
    stockLeft: 1,
    colorFamily: 'Crimson & Rust',
    image: 'https://soojidaara.in/cdn/shop/files/WhatsApp_Image_2026-12-13_at_18.23.59_1.jpg?v=1797230727',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/DSC00287.jpg?v=1772876047',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/DSC00287.jpg?v=1772876047',
    objectPosition: 'center 18%',
    description:
      'A striking vermilion-red Ilkal cotton saree woven with a traditional silk temple border and paired with an intricately hand-embroidered stitched Lambani blouse, ready to drape for celebrations.',
    storyNote:
      'Woven on pit looms in Ilkal using the iconic Tope Teni loop-joining technique before travelling to Sandur for Lambani embellishment.',
    careInstructions: [
      'Dry clean recommended for silk border and stitched embroidery.',
      'Dry strictly in shade; iron on reverse.',
    ],
    dimensions: 'Length 5.5 m · Width 1.15 m · Free-size adjustable stitched blouse',
    colors: ['#9B1E1B', '#1A1513', '#D9A73E'],
  },
  {
    id: 'sdm-il-02',
    slug: 'indigo-ilkal-cotton-lambani-saree',
    name: 'Indigo Ilkal Cotton Lambani Embroidered Saree',
    collection: 'ilkal-heritage',
    collectionLabel: 'Ilkal Heritage',
    price: 16000,
    boutiqueValuation: 22000,
    craftTechnique: 'Ilkal & Lambani',
    fabric: 'Pure Handloom Ilkal Cotton · Traditional Tope Teni Pallu',
    blouseIncluded: 'Coordinated unstitched blouse piece',
    artisanHours: '64 Hours · Loom + Hand Embroidery',
    origin: 'Ilkal & Sandur, Karnataka',
    featured: true,
    isNewArrival: true,
    stockLeft: 1,
    isOneOfAKind: true,
    colorFamily: 'Indigo & Blue',
    image: 'https://soojidaara.in/cdn/shop/files/DSC00287.jpg?v=1772876047',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/WhatsAppImage2026-12-04at11.12.27_1.jpg?v=1796470553',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/WhatsAppImage2026-12-04at11.12.27_1.jpg?v=1796470553',
    objectPosition: 'center 16%',
    description:
      'Deep twilight indigo Ilkal cotton elevated with vibrant crimson, mustard, and bone-white Lambani embroidery across the pallu and shoulder drape.',
    storyNote:
      'Celebrates two iconic North Karnataka clusters working in direct artisan-to-artisan partnership.',
    careInstructions: [
      'Cold gentle hand wash separately or dry clean.',
      'Do not soak or wring; dry in shade.',
    ],
    dimensions: 'Length 5.5 m · Width 1.15 m · Blouse Piece 0.85 m',
    colors: ['#1E3254', '#A62823', '#E8C468'],
  },
  {
    id: 'sdm-il-03',
    slug: 'teal-ilkal-lambani-saree',
    name: 'Peacock Teal Ilkal Cotton Lambani Saree',
    collection: 'ilkal-heritage',
    collectionLabel: 'Ilkal Heritage',
    price: 16000,
    boutiqueValuation: 21500,
    craftTechnique: 'Ilkal & Lambani',
    fabric: 'Handloom Ilkal Cotton · Multicolor Geometric Lambani Pallu',
    blouseIncluded: 'Matching unstitched Ilkal blouse piece',
    artisanHours: '62 Hours · Loom + Hand Embroidery',
    origin: 'Ilkal & Sandur, Karnataka',
    stockLeft: 2,
    colorFamily: 'Emerald & Teal',
    image: 'https://soojidaara.in/cdn/shop/files/WhatsAppImage2026-12-04at11.12.35_3.jpg?v=1796468502',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/WhatsAppImage2026-12-04at11.12.29.jpg?v=1796466404',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/DSC00287.jpg?v=1772876047',
    objectPosition: 'center 18%',
    description:
      'Vivid peacock-teal handloom Ilkal cotton anchored by traditional woven temple borders and illuminated with crisp multi-hued geometric Sandur stitchwork.',
    storyNote:
      'An earthy daytime heirloom that softens gracefully with every wear.',
    careInstructions: [
      'Dry clean recommended for initial wash.',
      'Gentle cold wash thereafter; dry in cool shade.',
    ],
    dimensions: 'Length 5.5 m · Width 1.15 m · Blouse Piece 0.85 m',
    colors: ['#15626A', '#7A1E1B', '#D9A12B'],
  },
  {
    id: 'sdm-il-04',
    slug: 'rust-orange-ilkal-lambani-saree',
    name: 'Terracotta Rust Ilkal Cotton Lambani Saree',
    collection: 'ilkal-heritage',
    collectionLabel: 'Ilkal Heritage',
    price: 16000,
    boutiqueValuation: 22500,
    craftTechnique: 'Ilkal & Lambani',
    fabric: 'Handloom Ilkal Cotton · Silk-Touch Tope Teni Pallu',
    blouseIncluded: 'Matching unstitched blouse piece',
    artisanHours: '64 Hours · Loom + Hand Embroidery',
    origin: 'Ilkal & Sandur, Karnataka',
    isLastOne: true,
    isOneOfAKind: true,
    stockLeft: 1,
    colorFamily: 'Crimson & Rust',
    image: 'https://soojidaara.in/cdn/shop/files/WhatsAppImage2026-12-04at11.12.23.jpg?v=1796464872',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/WhatsApp_Image_2026-12-04_at_11.12.36.jpg?v=1796464063',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/DSC00287.jpg?v=1772876047',
    objectPosition: 'center 18%',
    description:
      'Rich burnt-terracotta Ilkal cotton steeped in the red-soil tones of Ballari, detailed with rhythmic hand-stitched Lambani bands and delicate glinting mirrors along the pallu.',
    storyNote:
      'Crafted in limited runs of one to three drapes per dye batch.',
    careInstructions: [
      'Dry clean or cold hand wash separately.',
      'Dry in shade; iron on reverse.',
    ],
    dimensions: 'Length 5.5 m · Width 1.15 m · Blouse Piece 0.85 m',
    colors: ['#A84122', '#201917', '#D6AA4F'],
  },

  // === BLOUSES & UNSTITCHED SUITS (3) ===
  {
    id: 'sdm-bs-01',
    slug: 'yellow-kalamkari-lambani-fusion-blouse',
    name: 'Ochre Kalamkari-Lambani Fusion Blouse',
    collection: 'blouses-suits',
    collectionLabel: 'Blouses & Suits',
    price: 3800,
    boutiqueValuation: 5400,
    craftTechnique: 'Kalamkari–Lambani Fusion',
    fabric: 'Hand-Printed Kalamkari Cotton · Hand-Stitched Lambani Sleeves & Back',
    blouseIncluded: 'Ready-to-wear lined couture blouse with generous inner margins',
    artisanHours: '26 Hours · Handcrafted in Sandur',
    origin: 'Sandur Craft Studio',
    featured: true,
    isNewArrival: true,
    hasStitchedBlouse: true,
    stockLeft: 2,
    colorFamily: 'Ochre & Gold',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4716.jpg?v=1796987223',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/IMG_4710.jpg?v=1796986756',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/IMG_4741.jpg?v=1796992438',
    objectPosition: 'center 25%',
    description:
      'Botanical hand-printed Kalamkari cotton paired with geometric Sandur Lambani sleeve embroidery and mirror highlights. Tailored in adaptable free-size with ample internal alteration margins.',
    storyNote:
      'Effortlessly transforms solid handloom cottons, tussars, and raw silks into statement ensembles.',
    careInstructions: [
      'Dry clean recommended to preserve hand-dyed Kalamkari pigments and embroidery.',
      'Iron reverse side on low heat.',
    ],
    dimensions: 'Ready-to-wear Free Size (34" to 40" adjustable internal seams)',
    colors: ['#D6A12E', '#7C1D1A', '#264336'],
  },
  {
    id: 'sdm-bs-02',
    slug: 'crimson-cotton-lambani-embroidered-blouse',
    name: 'Sindoor Red Cotton Lambani Embroidered Blouse',
    collection: 'blouses-suits',
    collectionLabel: 'Blouses & Suits',
    price: 3200,
    boutiqueValuation: 4600,
    craftTechnique: 'Sandur Lambani',
    fabric: 'Pure Handspun Cotton · Dense Geometric Lambani Mirrorwork',
    blouseIncluded: 'Ready-to-wear artisan tailored blouse (adjustable margins)',
    artisanHours: '24 Hours · Handcrafted in Sandur',
    origin: 'Sandur Craft Studio',
    hasStitchedBlouse: true,
    stockLeft: 2,
    colorFamily: 'Crimson & Rust',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4741.jpg?v=1796992438',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/IMG_4737.jpg?v=1796992965',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/IMG_4716.jpg?v=1796987223',
    objectPosition: 'center 22%',
    description:
      'Deep sindoor cotton elevated with dense multi-hue Sandur Lambani embroidery across the sleeves and back neckline, tailored with generous inner seams.',
    storyNote:
      'Designed as an effortless heirloom separate for ivory, black, ochre, and raw tussar sarees.',
    careInstructions: [
      'Dry clean recommended.',
      'Store flat to protect mirrorwork edges.',
    ],
    dimensions: 'Ready-to-wear Free Size (34" to 40" adjustable internal seams)',
    colors: ['#8F1D21', '#E3B04B', '#1E466E'],
  },
  {
    id: 'sdm-bs-03',
    slug: 'cobalt-cotton-lambani-embroidered-blouse',
    name: 'Cobalt Indigo Cotton Lambani Blouse',
    collection: 'blouses-suits',
    collectionLabel: 'Blouses & Suits',
    price: 3200,
    boutiqueValuation: 4600,
    craftTechnique: 'Sandur Lambani',
    fabric: 'Pure Handloom Cotton · Hand-Embroidered Sleeve Panels',
    blouseIncluded: 'Ready-to-wear artisan blouse with inner alteration margins',
    artisanHours: '22 Hours · Hand-stitched in Sandur',
    origin: 'Sandur, Karnataka',
    hasStitchedBlouse: true,
    stockLeft: 2,
    colorFamily: 'Indigo & Blue',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4737.jpg?v=1796992965',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/IMG_4741.jpg?v=1796992438',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/IMG_4716.jpg?v=1796987223',
    objectPosition: 'center 22%',
    description:
      'Rich cobalt cotton tailored with geometric Sandur Lambani mirror panels across the elbow sleeves, balancing everyday ease with tribal craft precision.',
    storyNote:
      'Beloved by returning patrons for pairing with crisp handloom linens and solid Kanjivarams.',
    careInstructions: [
      'Dry clean or mild cold hand wash separately.',
      'Do not soak or wring.',
    ],
    dimensions: 'Ready-to-wear Free Size (34" to 40" adjustable seams)',
    colors: ['#1F3B63', '#D9A12B', '#8A1F1D'],
  },

  // === JEWELRY & POTLIS (3) ===
  {
    id: 'sdm-jp-01',
    slug: 'denim-lambani-embroidered-potli',
    name: 'Indigo Denim Lambani Embroidered Potli',
    collection: 'jewelry-potlis',
    collectionLabel: 'Jewelry & Potlis',
    price: 1350,
    boutiqueValuation: 2100,
    craftTechnique: 'Tribal Mirrorwork',
    fabric: 'Artisanal Indigo Denim · Hand-Stitched Lambani Mirrors & Tassels',
    blouseIncluded: 'Lined interior with braided drawstring & artisan tassels',
    artisanHours: '14 Hours · Handcrafted in Sandur',
    origin: 'Sandur, Karnataka',
    featured: true,
    isNewArrival: true,
    stockLeft: 3,
    colorFamily: 'Indigo & Blue',
    image: 'https://soojidaara.in/cdn/shop/files/WhatsApp_Image_2026-12-04_at_11.12.58_2.jpg?v=1796732852',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/WhatsApp_Image_2026-12-04_at_11.12.58_3.jpg?v=1796732853',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/IMG_4865.jpg?v=1797246446',
    objectPosition: 'center center',
    description:
      'Sturdy indigo denim reimagined through nomadic Banjara needlecraft, richly embroidered with circular shisha mirrors, vermilion kilan stitches, and handmade festive tassels.',
    storyNote:
      'Each potli carries subtle variations in stitch palette, making every piece genuinely one of a kind.',
    careInstructions: [
      'Spot clean gently with a soft dry or barely damp cloth.',
      'Store upright in its dust pouch away from moisture.',
    ],
    dimensions: 'Height 22 cm · Width 19 cm · Drawstring wrist loop',
    colors: ['#263B59', '#9E2A22', '#D9A73E'],
  },
  {
    id: 'sdm-jp-02',
    slug: 'pink-purple-lambani-work-neck-piece',
    name: 'Rani & Plum Lambani Tribal Neckpiece',
    collection: 'jewelry-potlis',
    collectionLabel: 'Jewelry & Potlis',
    price: 1200,
    boutiqueValuation: 1850,
    craftTechnique: 'Tribal Mirrorwork',
    fabric: 'Hand-Embroidered Cotton Medallions · Shisha Mirrors, Coins & Cowries',
    blouseIncluded: 'Adjustable hand-braided dori tie with artisanal tassel finish',
    artisanHours: '10 Hours · Hand-assembled in Sandur',
    origin: 'Sandur Banjara Artisans',
    featured: true,
    isNewArrival: true,
    stockLeft: 2,
    colorFamily: 'Rose & Plum',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4762.jpg?v=1796894274',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/IMG_4764.jpg?v=1796894274',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/IMG_4766.jpg?v=1796894273',
    objectPosition: 'center center',
    description:
      'A sculptural ceremonial neckpiece celebrating authentic Banjara adornment: hand-stitched plum and rani-pink mirror medallions accented with vintage-patina coins, cowrie shells, and braided thread ties.',
    storyNote:
      'Featherlight on the collarbone yet instantly arresting over raw linen, solid cotton sarees, or evening black.',
    careInstructions: [
      'Keep strictly away from water, humidity, sprays, and perfumes.',
      'Wipe metal coins gently with a soft dry cloth and store flat in a lined pouch.',
    ],
    dimensions: 'Adjustable neckline drop 24 to 38 cm · Lightweight artisan build',
    colors: ['#8F2458', '#522546', '#C29B57'],
  },
  {
    id: 'sdm-jp-03',
    slug: 'emerald-mirrorwork-cotton-potli',
    name: 'Forest Emerald Mirrorwork Cotton Potli',
    collection: 'jewelry-potlis',
    collectionLabel: 'Jewelry & Potlis',
    price: 950,
    boutiqueValuation: 1550,
    craftTechnique: 'Tribal Mirrorwork',
    fabric: 'Handwoven Cotton · Dense Shisha Mirrorwork & Cowrie Trim',
    blouseIncluded: 'Soft cotton lining with hand-twisted cord tassels',
    artisanHours: '11 Hours · Handcrafted in Sandur',
    origin: 'Sandur, Karnataka',
    stockLeft: 3,
    colorFamily: 'Emerald & Teal',
    image: 'https://soojidaara.in/cdn/shop/files/IMG_4864.jpg?v=1797246310',
    secondaryImage: 'https://soojidaara.in/cdn/shop/files/IMG_4861.jpg?v=1797245952',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/IMG_4865.jpg?v=1797246446',
    objectPosition: 'center center',
    description:
      'Jewel-toned forest emerald cotton embroidered with glowing circular mirrors and saffron geometric threads, an heirloom companion for festive evenings and celebrations.',
    storyNote:
      'Available in curated gift sets for bridal favors and ceremonial gifting upon studio request.',
    careInstructions: [
      'Dry wipe only; keep away from moisture.',
      'Store in breathable cloth pouch.',
    ],
    dimensions: 'Height 21 cm · Width 18 cm',
    colors: ['#1E513B', '#C29B57', '#8B2320'],
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getDirectSavingsPct(price: number, valuation: number): number {
  if (valuation <= price) return 0;
  return Math.round(((valuation - price) / valuation) * 100);
}
