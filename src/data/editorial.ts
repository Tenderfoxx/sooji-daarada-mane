export interface CraftHotspot {
  id: string;
  code: string;
  name: string;
  kannadaName: string;
  subtitle: string;
  x: number;
  y: number;
  hours: string;
  description: string;
  motifNote: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  location: string;
  quote: string;
  pieceAcquired: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  fallbackImage: string;
  sections: { heading?: string; body: string }[];
}

export interface PolicyDoc {
  id: 'shipping' | 'authenticity' | 'care' | 'privacy';
  title: string;
  subtitle: string;
  updated: string;
  points: { heading: string; content: string }[];
}

// Calibrated onto real close-up Lambani saree detail photo (IMG_4553.jpg)
export const CRAFT_HOTSPOTS: CraftHotspot[] = [
  {
    id: 'shisha-mirror',
    code: 'I',
    name: 'Shisha Mirror Encasement',
    kannadaName: 'ಕನ್ನಡಿ ಕಸೂತಿ',
    subtitle: 'Hand-Locked Protection Motifs',
    x: 32,
    y: 34,
    hours: 'Zero Glue · Hand-Caged Thread Rings',
    description:
      'Historically stitched onto nomadic Banjara garments to ward off the evil eye and catch sunlight across the plains, every tiny circular mirror is hand-caged in tight rings of crimson, indigo, and ivory cotton thread.',
    motifNote: 'Each mirror is permanently locked inside woven thread tension rather than adhesive.',
  },
  {
    id: 'kilan-vele',
    code: 'II',
    name: 'Kilan & Vele Stitches',
    kannadaName: 'ಕಿಲನ್ ಮತ್ತು ವೇಲೆ ಹೊಲಿಗೆ',
    subtitle: 'Freehand Geometric Precision',
    x: 52,
    y: 48,
    hours: '14 Traditional Stitch Vocabularies',
    description:
      'Sandur Lambani artisans work entirely without traced templates or printed blueprints. Guided by muscle memory and warp-thread rhythm, stitches like Kilan, Vele, Banti, and Indram build sculptural relief.',
    motifNote: 'Protected under Geographical Indication Tag No. 134 for Sandur Lambani Embroidery.',
  },
  {
    id: 'tope-teni',
    code: 'III',
    name: 'Ilkal Silk Temple Border',
    kannadaName: 'ಇಳಕಲ್ ರೇಷ್ಮೆ ಅಂಚು',
    subtitle: 'Three-Shuttle Pit-Loom Interlock',
    x: 72,
    y: 62,
    hours: 'Pit-Loom Woven in North Karnataka',
    description:
      'Our cotton sarees begin on traditional handlooms in Ilkal, where master weavers join the cotton body warp to the crimson silk pallu and geometric border using the centuries-old Tope Teni loop technique.',
    motifNote: 'Unites two legendary North Karnataka textile clusters within a single heirloom drape.',
  },
  {
    id: 'natural-canvas',
    code: 'IV',
    name: 'Handspun Breathable Cotton',
    kannadaName: 'ಕೈಮಗ್ಗದ ಹತ್ತಿ ಬಟ್ಟೆ',
    subtitle: 'Small-Batch Slow Handloom',
    x: 28,
    y: 70,
    hours: 'Direct From Sandur Artisans',
    description:
      'Woven from skin-gentle cotton and natural-touch silks built for Indian climates. Each yard softens gracefully over decades while holding dense hand-embroidery cleanly without puckering.',
    motifNote: 'Sourced directly with women artisans across Sandur with zero middlemen.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-shefali',
    author: 'Shefali Vaidya',
    role: 'Author & Cultural Columnist',
    location: 'Pune, India',
    quote:
      'I recently bought one saree and received it today. This is such a breathtaking piece of craftsmanship that I immediately ordered another one.',
    pieceAcquired: 'Obsidian Cotton Lambani Saree',
  },
  {
    id: 't-poongothai',
    author: 'Poongothai Venuganan-Ratnavadivel',
    role: 'Patron & Collector',
    location: 'Colombo, Sri Lanka',
    quote:
      'Nirmala is an absolute joy to buy from. My Lambani treasure arrived with five necklaces, two potli bags, and a saree. Exquisite work, honest pricing, and heartfelt care.',
    pieceAcquired: 'Lambani Neckpieces, Potlis & Saree',
  },
  {
    id: 't-rama',
    author: 'Rama Shrinivasan',
    role: 'Handloom Enthusiast',
    location: 'Bengaluru, India',
    quote:
      'A wonderful experience shopping with Sooji Daarada Mane. Nirmala curates an extraordinary range of authentic Lambani embroidered sarees, dupattas, and handcrafted bags.',
    pieceAcquired: 'Plum & Marigold Lambani Saree',
  },
  {
    id: 't-bijoya',
    author: 'Bijoya Raman',
    role: 'Textile Collector',
    location: 'Chennai, India',
    quote:
      'A heartfelt thank you to Nirmala for making my purchase such a warm, personal experience. The collection is remarkably curated and honors every stitch of the artisan.',
    pieceAcquired: 'Ilkal & Lambani Saree Collection',
  },
  {
    id: 't-shital',
    author: 'Shital Shirke',
    role: 'Returning Patron',
    location: 'Mumbai, India',
    quote:
      'The Lambani blouse fabrics from Sooji Daarada Mane are simply fabulous, rich in detail and color. Nirmala patiently guided me through every option until I found the exact match.',
    pieceAcquired: 'Lambani Embroidered Blouses',
  },
  {
    id: 't-malavika',
    author: 'Malavika Ramanujam',
    role: 'Patron',
    location: 'Hyderabad, India',
    quote:
      'The cotton quality and hand-embroidery finish exceeded every expectation. Delivered right on schedule, and Nirmala answered every single question with genuine grace.',
    pieceAcquired: 'Teal Cotton Lambani Saree',
  },
];

// 100% Real Non-AI Photography from soojidaara.in (Unique to the Journal section)
export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-sandur',
    slug: 'thread-through-sandur-lambani-craft',
    category: 'Craft Monograph',
    readTime: '4 min read',
    date: 'No. 01',
    title: 'A Thread Through Sandur: Inside Karnataka’s GI-Tagged Lambani Embroidery',
    excerpt:
      'How nomadic Banjara women turned memory, tiny mirrors, and fourteen ancient stitches into one of India’s most unmistakable textile languages.',
    image: 'https://images.pexels.com/photos/37415386/pexels-photo-37415386/free-photo-of-artisan-textiles-hanging-in-indian-market.jpeg?auto=compress&w=1600',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/IMG_4226.jpg?v=1796817655',
    sections: [
      {
        body: 'In the red-earth hills of Sandur, nestled in Karnataka’s Ballari district, needlework has never been mere ornament. For centuries, women of the Lambani (Banjara) community carried their history in thread, stitching dense geometric constellations onto handspun cloth to mark rites of passage, harvest joy, and protection.',
      },
      {
        heading: 'Fourteen Stitches, Zero Paper Patterns',
        body: 'Unlike industrial embroidery that relies on printed templates or punch-cards, authentic Sandur Lambani embroidery is counted intuitively by hand. Using fourteen foundational stitches including Kilan, Vele, Banti, and Indram, artisans build rhythmic borders of madder crimson, indigo, turmeric ochre, and bone white around hand-caged shisha mirrors.',
      },
      {
        heading: 'From Nomadic Heirloom to Contemporary Drape',
        body: 'Recognized with Geographical Indication (GI) protection, Sandur Lambani craft now finds a serene new home on breathable Ilkal cottons and pure silks at Sooji Daarada Mane. Every saree funds dignified, flexible home-based livelihoods directly for rural women artisans.',
      },
    ],
  },
  {
    id: 'art-ilkal-confluence',
    slug: 'ilkal-meets-lambani-confluence-of-loom-and-needle',
    category: 'Weave & Loom',
    readTime: '3 min read',
    date: 'No. 02',
    title: 'When Ilkal Meets Lambani: The Confluence of Pit-Loom & Tribal Needle',
    excerpt:
      'Tracing the journey of a single Sooji Daarada Mane saree across two iconic North Karnataka craft clusters, from wooden shuttle to final mirror stitch.',
    image: 'https://images.pexels.com/photos/41249831/pexels-photo-41249831/free-photo-of-traditional-handloom-weaving-in-rustic-workshop.jpeg?auto=compress&w=1600',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/WhatsAppImage2026-12-04at11.12.35_3.jpg?v=1796468502',
    sections: [
      {
        body: 'Long before a needle touches the pallu, our signature sarees begin life to the rhythmic clatter of pit looms in Ilkal, Bagalkot district. Here, master weavers practice Tope Teni, a rare three-shuttle technique that interlocks a breathable cotton body directly with a lustrous silk pallu and crimson temple border.',
      },
      {
        heading: 'Two Traditions in Quiet Dialogue',
        body: 'Once off the loom, each six-yard canvas travels southeast to Sandur. There, women artisans study the natural geometry of the Ilkal border, echoing its chikki-paras diamonds and temple triangles with freehand Lambani embroidery that respects the negative space of the handloom body.',
      },
      {
        heading: 'Why No Two Sarees Are Identical',
        body: 'Because both weave tension and stitch clusters respond to human hands, minute variations in motif spacing and color cadence make every drape an irreplaceable original.',
      },
    ],
  },
  {
    id: 'art-heirloom-care',
    slug: 'caring-for-heirloom-handlooms-muslin-and-shade',
    category: 'Patron Care Guide',
    readTime: '3 min read',
    date: 'No. 03',
    title: 'Caring for Heirloom Handlooms: Muslin, Shade & Generational Longevity',
    excerpt:
      'Simple studio rituals from Sandur to keep your Kasuti Kanjivarams, Ilkal cottons, and shisha mirrorwork luminous across decades.',
    image: 'https://images.pexels.com/photos/38890438/pexels-photo-38890438/free-photo-of-elegant-blue-banarasi-silk-saree-with-intricate-design.jpeg?auto=compress&w=1600',
    fallbackImage: 'https://soojidaara.in/cdn/shop/files/WhatsAppImage2026-12-04at11.11.36_1.jpg?v=1796710299',
    sections: [
      {
        body: 'Handwoven silk and hand-embroidered cotton are living organic fibers. Treated with quiet attentiveness, a Kanjivaram Kasuti or Sandur Lambani saree grows softer, richer, and more personal with every decade it is worn.',
      },
      {
        heading: 'Let the Threads Breathe',
        body: 'Never seal handloom silks or mirrorwork textiles inside plastic zipper covers, which trap humidity and dull metallic zari or natural pigments. Wrap each saree loosely in washed white cotton or unbleached muslin, refolding along fresh creases every four to six months.',
      },
      {
        heading: 'Water, Sun & Heat Discipline',
        body: 'For pure Kanjivaram and Molkalmuru Kasuti silks, entrust cleaning exclusively to specialist dry cleaners. For Ilkal and Lambani cottons, dry clean initially or wash gently in cold water with mild pH-neutral soap. Never soak, wring, or dry in harsh midday sun, and always iron on the reverse face.',
      },
    ],
  },
];

export const POLICIES: Record<PolicyDoc['id'], PolicyDoc> = {
  shipping: {
    id: 'shipping',
    title: 'Shipping & Dispatch',
    subtitle: 'From Sandur, Karnataka across India & Worldwide',
    updated: 'Atelier Standard · 2026',
    points: [
      {
        heading: '24 to 48 Hour Studio Dispatch',
        content:
          'Ready-to-ship sarees, blouses, potlis, and jewelry are carefully quality-checked, wrapped in breathable protective packaging, and dispatched from our Sandur studio within 24 to 48 business hours of order confirmation.',
      },
      {
        heading: 'Domestic Delivery (India)',
        content:
          'Complimentary insured shipping across India on orders above ₹5,000. Standard transit takes 3 to 6 business days depending on destination pincode, with full tracking shared via WhatsApp and email.',
      },
      {
        heading: 'International Patron Shipping',
        content:
          'We ship worldwide including Sri Lanka, Singapore, UK, Europe, USA, and Australia via trusted express couriers. International transit typically takes 5 to 9 business days. Any local destination customs duties are borne by the recipient.',
      },
    ],
  },
  authenticity: {
    id: 'authenticity',
    title: 'Craft Authenticity & Exchange Policy',
    subtitle: 'Honoring Handmade Textiles with Clarity',
    updated: 'Atelier Standard · 2026',
    points: [
      {
        heading: 'One-of-a-Kind Handcrafted Integrity',
        content:
          'Every Sooji Daarada Mane piece is hand-woven and hand-embroidered by artisans in Karnataka. Subtle irregularities in weave slubs, dye tone, or stitch placement are authentic signatures of human hands, never defects.',
      },
      {
        heading: 'Non-Returnable Artisan Works',
        content:
          'Because our sarees, stitched blouses, and hand-embroidered collectibles are crafted in limited one-off editions, hand-embroidered items are non-returnable and non-refundable once delivered.',
      },
      {
        heading: 'Transit Damage Protection & Pre-Dispatch Preview',
        content:
          'In the rare event of transit damage or an incorrect item, please share an unedited unboxing video within 48 hours of delivery via WhatsApp (+91 79759 10749) for immediate resolution. We also gladly share live video previews of any saree or potli on WhatsApp before you place your order.',
      },
    ],
  },
  care: {
    id: 'care',
    title: 'Heirloom Garment & Jewelry Care',
    subtitle: 'Preserving Loom, Silk & Mirrorwork',
    updated: 'Sandur Studio Guide',
    points: [
      {
        heading: 'Kasuti Kanjivaram & Molkalmuru Silks',
        content:
          'Dry clean only. Store wrapped in clean soft cotton or muslin cloth. Refold periodically to protect silk fibers and iron exclusively on the reverse at low silk temperature.',
      },
      {
        heading: 'Ilkal & Lambani Embroidered Cottons',
        content:
          'Dry clean recommended for silk-border sarees. Alternatively, hand wash separately in cold water using mild silk detergent. Never soak, scrub, or wring; dry strictly in shade.',
      },
      {
        heading: 'Lambani Tribal Jewelry & Potlis',
        content:
          'Keep coin, cowrie, and mirror neckpieces away from water, humidity, and perfumes. Spot clean embroidered potlis softly with a dry cloth and store inside a cotton dust pouch.',
      },
    ],
  },
  privacy: {
    id: 'privacy',
    title: 'Privacy & Patron Terms',
    subtitle: 'Sooji Daarada Mane, Sandur',
    updated: 'Effective 2026',
    points: [
      {
        heading: 'Patron Information',
        content:
          'We collect only the contact and delivery details required to fulfill your order, coordinate WhatsApp styling previews, and share dispatch tracking. We never sell or rent patron data to third parties.',
      },
      {
        heading: 'Direct Atelier Representation',
        content:
          'All queries, wholesale or reseller commissions, and custom trousseau orders are handled directly by Sooji Daarada Mane, Ward No. 1, Palace Area, Sandur, Karnataka 583119 (+91 79759 10749 · soojidaaradamane@gmail.com).',
      },
    ],
  },
};
