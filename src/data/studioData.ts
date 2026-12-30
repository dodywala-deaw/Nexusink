export type LangCode = 'en' | 'id';

export type StyleCategory =
  | 'all'
  | 'cyber'
  | 'botanical'
  | 'realism'
  | 'ornamental'
  | 'color';

export interface ArtworkItem {
  id: string;
  image: string;
  category: Exclude<StyleCategory, 'all'>;
  aspectClass: string;
  gridSpanClass: string;
  year: string;
  hours: string;
  artistId: string;
  sizeCm: string;
  placementKey: string;
  title: Record<LangCode, string>;
  subtitle: Record<LangCode, string>;
  description: Record<LangCode, string>;
}

export interface ArtistProfile {
  id: string;
  name: string;
  sigilVariant: 'cyber' | 'botanical' | 'chrome';
  yearsExp: string;
  languages: string;
  featuredStyle: Exclude<StyleCategory, 'all'>;
  role: Record<LangCode, string>;
  bio: Record<LangCode, string>;
  specialties: Record<LangCode, string>;
}

export interface GoogleReview {
  id: string;
  author: string;
  origin: string;
  rating: number;
  relativeTime: Record<LangCode, string>;
  styleTag: string;
  artistName: string;
  langWritten: LangCode;
  quote: Record<LangCode, string>;
}

export const LANGUAGES: { code: LangCode; label: string; native: string }[] = [
  { code: 'en', label: 'EN', native: 'English' },
  { code: 'id', label: 'ID', native: 'Bahasa Indonesia' },
];

export const HERO_IMAGE = '/src/assets/images/hero_nexus_bali_zoom_artsy_1798633940156.jpg';

export const ARTWORKS: ArtworkItem[] = [
  {
    id: 'cyber-sleeve-01',
    image: '/src/assets/images/tattoo_cyber_organic_1798583339007.jpg',
    category: 'cyber',
    aspectClass: 'aspect-[3/4]',
    gridSpanClass: 'md:col-span-5 md:row-span-2',
    year: '2026',
    hours: '7h',
    artistId: 'raka',
    sizeCm: '32 cm',
    placementKey: 'Full Outer Arm',
    title: {
      en: 'Kinetic Pulse Sleeve',
      id: 'Lengan Kinetic Pulse',
    },
    subtitle: {
      en: 'Cyber-Organic · Blackwork & Acid Ink',
      id: 'Cyber-Organik · Blackwork & Tinta Acid',
    },
    description: {
      en: 'Freehand blackwork tension lines interwoven with electric chartreuse and vermilion micro-highlights sculpted around the elbow contour.',
      id: 'Garis blackwork freehand yang berpadu dengan aksen chartreuse elektrik dan vermilion mengikuti kontur siku secara presisi.',
    },
  },
  {
    id: 'balinese-flora-02',
    image: '/src/assets/images/tattoo_balinese_flora_1798583340658.jpg',
    category: 'botanical',
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'md:col-span-4',
    year: '2026',
    hours: '4h',
    artistId: 'nadia',
    sizeCm: '18 cm',
    placementKey: 'Inner Forearm',
    title: {
      en: 'Oberoi Hibiscus Geometry',
      id: 'Geometri Kembang Sepatu Oberoi',
    },
    subtitle: {
      en: 'Fine-Line Botanical · Saffron Wash',
      id: 'Botani Fine-Line · Gradasi Saffron',
    },
    description: {
      en: 'Delicate frangipani and Balinese hibiscus petals layered over razor-thin sacred geometry with warm coral and saffron ink shading.',
      id: 'Kelopak kamboja dan kembang sepatu Bali halus yang dipadukan geometri sakral tipis serta gradasi tinta koral hangat.',
    },
  },
  {
    id: 'chrome-koi-03',
    image: '/src/assets/images/tattoo_chrome_koi_1798583340135.jpg',
    category: 'realism',
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'md:col-span-3',
    year: '2026',
    hours: '5h',
    artistId: 'soraia',
    sizeCm: '16 cm',
    placementKey: 'Shoulder Blade',
    title: {
      en: 'Liquid Chrome Koi',
      id: 'Koi Krom Cair',
    },
    subtitle: {
      en: 'Micro-Realism · Cobalt & Crimson',
      id: 'Mikro-Realisme · Kobalt & Merah',
    },
    description: {
      en: 'Metallic liquid-silver scales finished with electric cobalt and crimson fins, balanced by airy stipple shadows for crisp longevity.',
      id: 'Sisik perak metalik berkilau dengan sirip biru kobalt dan merah menyala serta bayangan stippling agar tahan lama.',
    },
  },
  {
    id: 'ornamental-spine-04',
    image: '/src/assets/images/tattoo_ornamental_back_1798583341440.jpg',
    category: 'ornamental',
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'md:col-span-4',
    year: '2025',
    hours: '8h',
    artistId: 'nadia',
    sizeCm: '42 cm',
    placementKey: 'Upper Spine & Back',
    title: {
      en: 'Solaris Spine Mandala',
      id: 'Mandala Tulang Belakang Solaris',
    },
    subtitle: {
      en: 'Ornamental Dotwork · Architecture',
      id: 'Dotwork Ornamental · Arsitektural',
    },
    description: {
      en: 'Symmetrical architectural linework and Balinese lotus geometry aligned precisely along the spine with suspended pendulum drops.',
      id: 'Garis arsitektural simetris dan geometri teratai Bali yang diselaraskan lurus sepanjang tulang belakang.',
    },
  },
  {
    id: 'surreal-tiger-05',
    image: '/src/assets/images/tattoo_surreal_color_1798583342317.jpg',
    category: 'color',
    aspectClass: 'aspect-[3/4]',
    gridSpanClass: 'md:col-span-3',
    year: '2026',
    hours: '6.5h',
    artistId: 'raka',
    sizeCm: '24 cm',
    placementKey: 'Forearm',
    title: {
      en: 'Barong Tiger Surge',
      id: 'Gelombang Harimau Barong',
    },
    subtitle: {
      en: 'Neo-Traditional · Vermilion & Jade',
      id: 'Neo-Tradisional · Vermilion & Giok',
    },
    description: {
      en: 'A contemporary reimagining of Balinese guardian tiger iconography swept in swirling vermilion, deep emerald jade, and gold pigments.',
      id: 'Interpretasi modern topeng harimau penjaga Bali dalam pusaran tinta vermilion, hijau giok pekat, dan emas hangat.',
    },
  },
];

export const ARTISTS: ArtistProfile[] = [
  {
    id: 'raka',
    name: 'Raka Pratama',
    sigilVariant: 'cyber',
    yearsExp: '11 yrs',
    languages: 'EN · ID',
    featuredStyle: 'cyber',
    role: {
      en: 'Founder & Lead Concept Artist',
      id: 'Pendiri & Lead Concept Artist',
    },
    bio: {
      en: 'Blends Balinese woodblock energy with sharp futuristic freehand flow and saturated vermilion accents built to age crisply.',
      id: 'Memadukan energi ukir Bali dengan aliran garis futuristik freehand serta aksen warna vermilion yang tajam dan awet.',
    },
    specialties: {
      en: 'Cyber-Organic · Neo-Traditional · Custom Sleeves',
      id: 'Cyber-Organik · Neo-Tradisional · Lengan Kustom',
    },
  },
  {
    id: 'nadia',
    name: 'Nadia Kusuma',
    sigilVariant: 'botanical',
    yearsExp: '8 yrs',
    languages: 'EN · ID',
    featuredStyle: 'botanical',
    role: {
      en: 'Fine-Line & Sacred Geometry Lead',
      id: 'Spesialis Fine-Line & Geometri Sakral',
    },
    bio: {
      en: 'Known across Seminyak for feather-light single-needle lines, symmetrical spine architecture, and warm tropical botanical pieces.',
      id: 'Dikenal di Seminyak dengan garis jarum tunggal ultra-halus, simetri tulang belakang, dan botani tropis yang lembut.',
    },
    specialties: {
      en: 'Fine-Line · Ornamental Dotwork · Botanicals',
      id: 'Fine-Line · Dotwork Ornamental · Botani',
    },
  },
  {
    id: 'soraia',
    name: 'Soraia Mendez',
    sigilVariant: 'chrome',
    yearsExp: '9 yrs',
    languages: 'EN · ID',
    featuredStyle: 'realism',
    role: {
      en: 'Color & Chrome Micro-Realism',
      id: 'Realisme Mikro & Efek Krom',
    },
    bio: {
      en: 'Former Barcelona illustrator translating metallic reflections, vivid electric cobalt, and surreal miniatures onto skin.',
      id: 'Mantan ilustrator Barcelona yang menuangkan refleksi metalik, biru kobalt cerah, dan miniatur surealis ke atas kulit.',
    },
    specialties: {
      en: 'Micro-Realism · Liquid Chrome · Surreal Color',
      id: 'Mikro-Realisme · Krom Cair · Warna Surealis',
    },
  },
];

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-1',
    author: 'Clara Whitfield',
    origin: 'Melbourne, AU',
    rating: 5,
    relativeTime: {
      en: '2 weeks ago',
      id: '2 minggu lalu',
    },
    styleTag: 'Fine-Line Botanical',
    artistName: 'Nadia Kusuma',
    langWritten: 'en',
    quote: {
      en: 'Booked via WhatsApp the morning we landed in Seminyak. Every needle was unsealed in front of me, the studio feels like a private art gallery, and my hibiscus healed flawlessly before my flight home.',
      id: 'Booking lewat WhatsApp pagi hari saat kami mendarat di Seminyak. Semua jarum dibuka di depan saya, studionya terasa seperti galeri seni pribadi, dan tato sembuh sempurna sebelum pulang.',
    },
  },
  {
    id: 'rev-2',
    author: 'Dimas Ardiansyah',
    origin: 'Jakarta, ID',
    rating: 5,
    relativeTime: {
      en: '1 month ago',
      id: '1 bulan lalu',
    },
    styleTag: 'Cyber-Organic Sleeve',
    artistName: 'Raka Pratama',
    langWritten: 'id',
    quote: {
      en: 'Best futuristic tattoo studio in Bali. Raka freehanded my entire forearm flow in 40 minutes and nailed the acid green highlight balance. Cleanest workstation I have seen.',
      id: 'Studio tato futuristik terbaik di Bali. Raka menggambar freehand seluruh alur lengan bawah dalam 40 menit dengan aksen hijau yang presisi dan sangat bersih.',
    },
  },
  {
    id: 'rev-3',
    author: 'Mateo Navarro',
    origin: 'Madrid, ES',
    rating: 5,
    relativeTime: {
      en: '3 weeks ago',
      id: '3 minggu lalu',
    },
    styleTag: 'Liquid Chrome Koi',
    artistName: 'Soraia Mendez',
    langWritten: 'en',
    quote: {
      en: 'Messaging on Instagram DM made everything effortless. Soraia designed a metallic koi that genuinely looks liquid under the light. Worth every rupiah.',
      id: 'Berkomunikasi lewat Instagram DM sangat mudah. Soraia merancang koi metalik yang benar-benar terlihat cair terkena cahaya.',
    },
  },
  {
    id: 'rev-4',
    author: 'Hannah Bergmann',
    origin: 'Berlin, DE',
    rating: 5,
    relativeTime: {
      en: '1 month ago',
      id: '1 bulan lalu',
    },
    styleTag: 'Ornamental Dotwork',
    artistName: 'Nadia Kusuma',
    langWritten: 'en',
    quote: {
      en: 'Hospital-grade hygiene, vegan EU inks, and zero rushing. They gave me clear instructions for surfing and flying back home with a second-skin wrap.',
      id: 'Kebersihan setara rumah sakit, tinta vegan standar EU, dan tidak terburu-buru. Instruksi perawatan untuk berselancar dan penerbangan sangat jelas.',
    },
  },
  {
    id: 'rev-5',
    author: 'Camille Laurent',
    origin: 'Lyon, FR',
    rating: 5,
    relativeTime: {
      en: '2 months ago',
      id: '2 bulan lalu',
    },
    styleTag: 'Neo-Traditional Color',
    artistName: 'Raka Pratama',
    langWritten: 'en',
    quote: {
      en: 'Booked via Facebook DM two days ahead. The lighting, music, and warmth of the team made a 6-hour color session fly by. Everyone asks where I got this Balinese tiger.',
      id: 'Booking lewat Facebook DM dua hari sebelumnya. Pencahayaan, musik, dan keramahan tim membuat sesi warna 6 jam terasa cepat.',
    },
  },
];
