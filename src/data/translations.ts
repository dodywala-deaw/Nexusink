import { LangCode, StyleCategory } from './studioData';

export interface TranslationPack {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    gallery: string;
    artists: string;
    booking: string;
    reviews: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    metrics: {
      ratingLabel: string;
      hygieneValue: string;
      hygieneLabel: string;
      languagesValue: string;
      languagesLabel: string;
      hoursLabel: string;
    };
  };
  ticker: string[];
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: Record<StyleCategory, string>;
    bookThisStyle: string;
    close: string;
    artistLabel: string;
    placementLabel: string;
    sizeLabel: string;
    sessionLabel: string;
  };
  artists: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bookWith: string;
    experienceLabel: string;
    speaksLabel: string;
  };
  booking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { title: string; detail: string }[];
    form: {
      nameLabel: string;
      namePlaceholder: string;
      styleLabel: string;
      artistLabel: string;
      anyArtist: string;
      placementLabel: string;
      placementPlaceholder: string;
      sizeLabel: string;
      sizes: string[];
      dateLabel: string;
      ideaLabel: string;
      ideaPlaceholder: string;
      previewTitle: string;
      copyButton: string;
      copiedButton: string;
      sendWhatsApp: string;
      sendInstagram: string;
      sendFacebook: string;
      dmNote: string;
      validationError: string;
      copiedToast: string;
      templateIntro: string;
      templateFields: {
        name: string;
        style: string;
        artist: string;
        placement: string;
        size: string;
        date: string;
        language: string;
        idea: string;
      };
    };
  };
  reviews: {
    eyebrow: string;
    title: string;
    googleSummary: string;
    writeReview: string;
    filterAll: string;
    basedOn: string;
    artistPrefix: string;
  };
  visit: {
    eyebrow: string;
    title: string;
    addressLabel: string;
    hoursLabel: string;
    walkinsText: string;
    openMaps: string;
    directChannels: string;
    whatsappLabel: string;
    instagramLabel: string;
    facebookLabel: string;
    standards: { title: string; detail: string }[];
  };
  chat: {
    triggerLabel: string;
    headerTitle: string;
    headerSub: string;
    greeting: string;
    placeholder: string;
    send: string;
    handoffPrompt: string;
    close: string;
    topics: { id: string; label: string; reply: string }[];
    fallbackReply: string;
  };
  footer: {
    tagline: string;
    navigationTitle: string;
    socialTitle: string;
    copyright: string;
    developedBy: string;
    languageLabel: string;
  };
}

export const TRANSLATIONS: Record<LangCode, TranslationPack> = {
  en: {
    meta: {
      title: 'Nexus Ink – Futuristic Tattoo Studio in Seminyak, Bali',
      description:
        'Vibrant, sterile custom tattoo studio in Seminyak, Bali. Book fine-line, cyber-organic, and color realism via WhatsApp, Instagram, or Facebook DM.',
    },
    nav: {
      gallery: 'Gallery',
      artists: 'Artists',
      booking: 'Booking',
      reviews: 'Reviews',
      cta: 'Book Now',
    },
    hero: {
      eyebrow: 'Seminyak, Bali · Oberoi District',
      headline: 'Future ink forged in Bali light.',
      subheadline:
        'A vibrant, sterile tattoo gallery crafting custom cyber-organic sleeves, fine-line botanicals, and liquid-chrome realism for travelers and collectors.',
      primaryCta: 'Start Booking',
      secondaryCta: 'View Gallery',
      imageAlt:
        'Nexus Ink avant-garde gallery artwork with sculpted painted hands on the left and a couple showcasing Balinese Barong and mandala full-back tattoos in acid lime, cobalt, and vermilion',
      metrics: {
        ratingLabel: 'Google Reviews · 418 travelers',
        hygieneValue: '100% Sterile',
        hygieneLabel: 'Autoclave & vegan EU-REACH ink',
        languagesValue: '2 Languages',
        languagesLabel: 'English & Indonesian support',
        hoursLabel: 'Walk-ins & bookings daily',
      },
    },
    ticker: [
      'Seminyak, Bali',
      'Cyber-Organic',
      'Fine-Line Botanicals',
      'Liquid-Chrome Realism',
      'Ornamental Dotwork',
      'Neo-Traditional Color',
      'Vegan EU-REACH Pigments',
      'Walk-Ins Welcome Daily',
    ],
    gallery: {
      eyebrow: 'Selected Works',
      title: 'Pigment meets precision.',
      subtitle:
        'Explore recent custom pieces tattooed at our Seminyak studio. Click any work to inspect details or book a similar style.',
      filters: {
        all: 'All Styles',
        cyber: 'Cyber-Organic',
        botanical: 'Botanical',
        realism: 'Micro-Realism',
        ornamental: 'Ornamental',
        color: 'Neo-Trad Color',
      },
      bookThisStyle: 'Book this style',
      close: 'Close preview',
      artistLabel: 'Artist',
      placementLabel: 'Placement',
      sizeLabel: 'Scale',
      sessionLabel: 'Session',
    },
    artists: {
      eyebrow: 'Resident Collective',
      title: 'Three minds. Distinct ink languages.',
      subtitle:
        'Every piece starts with a custom drawing built around your anatomy, travel dates, and healing schedule.',
      bookWith: 'Book with',
      experienceLabel: 'Experience',
      speaksLabel: 'Speaks',
    },
    booking: {
      eyebrow: 'Direct DM Booking',
      title: 'Book directly where you chat.',
      subtitle:
        'No clunky accounts or checkout fees. Build your brief once and send it straight to our studio desk on WhatsApp, Instagram DM, or Facebook DM.',
      steps: [
        {
          title: '01. Share your vision',
          detail: 'Choose style, placement, size, and your Bali dates.',
        },
        {
          title: '02. Get instant quote & sketch slot',
          detail: 'Our team replies in English or Indonesian with IDR/USD/EUR pricing.',
        },
        {
          title: '03. Lock your chair',
          detail: 'Confirm your deposit or same-day walk-in time in Seminyak.',
        },
      ],
      form: {
        nameLabel: 'Your name',
        namePlaceholder: 'e.g. Alex Mercer',
        styleLabel: 'Tattoo style',
        artistLabel: 'Preferred artist',
        anyArtist: 'First available artist',
        placementLabel: 'Body placement',
        placementPlaceholder: 'e.g. Inner forearm, calf, shoulder',
        sizeLabel: 'Approximate size',
        sizes: ['Small (5–10 cm)', 'Medium (10–20 cm)', 'Large (20–35 cm)', 'Full Sleeve / Back'],
        dateLabel: 'Preferred date in Bali',
        ideaLabel: 'Idea & reference notes',
        ideaPlaceholder: 'Describe motif, color preferences, cover-up needs, or flight date...',
        previewTitle: 'Ready-to-send booking brief',
        copyButton: 'Copy Brief',
        copiedButton: 'Copied',
        sendWhatsApp: 'Book on WhatsApp',
        sendInstagram: 'Copy & Instagram DM',
        sendFacebook: 'Copy & Facebook DM',
        dmNote:
          'WhatsApp opens pre-filled. For Instagram and Facebook DM, we automatically copy your brief so you can paste and hit send.',
        validationError: 'Please enter your name and briefly describe your tattoo idea first.',
        copiedToast: 'Booking brief copied — paste it into the DM chat.',
        templateIntro: 'Hi Nexus Ink Seminyak! I would like to book a tattoo:',
        templateFields: {
          name: 'Name',
          style: 'Style',
          artist: 'Artist',
          placement: 'Placement',
          size: 'Size',
          date: 'Preferred Date',
          language: 'Language',
          idea: 'Concept',
        },
      },
    },
    reviews: {
      eyebrow: 'Verified Google Reviews',
      title: 'Trusted by global travelers.',
      googleSummary: 'Google Rating',
      writeReview: 'Leave a Google Review',
      filterAll: 'All Languages',
      basedOn: 'Based on 418 reviews in Seminyak, Bali',
      artistPrefix: 'Artist:',
    },
    visit: {
      eyebrow: 'Studio Sanctuary',
      title: 'Find us in the heart of Oberoi.',
      addressLabel: 'Address',
      hoursLabel: 'Opening Hours',
      walkinsText: 'Walk-ins welcome daily · Free design consultation',
      openMaps: 'Open in Google Maps',
      directChannels: 'Direct Channels',
      whatsappLabel: 'WhatsApp Desk',
      instagramLabel: 'Instagram',
      facebookLabel: 'Facebook',
      standards: [
        {
          title: 'Hospital-grade sterilization',
          detail: 'Single-use sealed cartridges opened right in front of every client.',
        },
        {
          title: 'Vegan EU-REACH pigments',
          detail: 'Vibrant, hypoallergenic inks safe for sensitive skin and tropical healing.',
        },
        {
          title: 'Traveler aftercare kit',
          detail: 'Breathable second-skin wrap included for flights, beach heat, and clean recovery.',
        },
      ],
    },
    chat: {
      triggerLabel: 'Instant Support',
      headerTitle: 'Nexus Ink Support',
      headerSub: 'Instant answers · EN & ID',
      greeting:
        'Hi from Seminyak! Tap a topic below for instant answers, or ask us anything about pricing, hygiene, or walk-ins.',
      placeholder: 'Ask about price, aftercare, location...',
      send: 'Send',
      handoffPrompt: 'Prefer a live artist reply?',
      close: 'Close support chat',
      topics: [
        {
          id: 'price',
          label: 'Pricing & deposits',
          reply:
            'Minimum piece starts around IDR 900k (~$60 USD). Custom medium pieces range IDR 2.5M–6M depending on detail and color. We accept IDR cash, card, QRIS, and bank transfer.',
        },
        {
          id: 'hygiene',
          label: 'Hygiene & inks',
          reply:
            '100% single-use sealed needles opened in front of you, full medical barrier wraps, autoclave sterilization, and vegan EU-REACH certified vibrant pigments.',
        },
        {
          id: 'walkin',
          label: 'Walk-ins & hours',
          reply:
            'We are open daily 10:00 – 21:00 WITA in Seminyak, Bali. Same-day walk-ins are available most afternoons for fine-line and custom flash.',
        },
        {
          id: 'flight',
          label: 'Swimming & flights',
          reply:
            'We apply breathable second-skin film so you can fly comfortably right after your session. Avoid ocean, pools, and direct sun for 10–14 days for vibrant healing.',
        },
      ],
      fallbackReply:
        'Thanks for reaching out! For an exact quote or custom sketch slot, tap WhatsApp, Instagram DM, or Facebook DM below to chat directly with our Seminyak desk.',
    },
    footer: {
      tagline: 'Vibrant custom tattoo studio & contemporary ink gallery in Seminyak, Bali.',
      navigationTitle: 'Explore',
      socialTitle: 'Connect',
      copyright: '© 2026 Nexus Ink Seminyak. All rights reserved.',
      developedBy: 'Developed by DEAW',
      languageLabel: 'Language',
    },
  },
  id: {
    meta: {
      title: 'Nexus Ink – Studio Tato Futuristik di Seminyak, Bali',
      description:
        'Studio tato kustom yang penuh warna dan steril di Seminyak, Bali. Booking fine-line, cyber-organik, dan realisme warna lewat WhatsApp, Instagram, atau Facebook DM.',
    },
    nav: {
      gallery: 'Galeri',
      artists: 'Seniman',
      booking: 'Booking',
      reviews: 'Ulasan',
      cta: 'Pesan Sekarang',
    },
    hero: {
      eyebrow: 'Seminyak, Bali · Kawasan Oberoi',
      headline: 'Tinta masa depan di cahaya Bali.',
      subheadline:
        'Galeri tato yang vibran dan steril untuk karya kustom cyber-organik, botani fine-line, dan realisme krom cair bagi wisatawan maupun kolektor.',
      primaryCta: 'Mulai Booking',
      secondaryCta: 'Lihat Galeri',
      imageAlt:
        'Karya galeri avant-garde Nexus Ink dengan tangan bercat di kiri dan pasangan bertato punggung penuh Barong Bali dan mandala dalam warna hijau limau, kobalt, dan vermilion',
      metrics: {
        ratingLabel: 'Ulasan Google · 418 tamu',
        hygieneValue: '100% Steril',
        hygieneLabel: 'Autoklaf & tinta vegan EU-REACH',
        languagesValue: '2 Bahasa',
        languagesLabel: 'Dukungan Bahasa Inggris & Indonesia',
        hoursLabel: 'Walk-in & booking tiap hari',
      },
    },
    ticker: [
      'Seminyak, Bali',
      'Cyber-Organik',
      'Botani Fine-Line',
      'Realisme Krom Cair',
      'Dotwork Ornamental',
      'Warna Neo-Tradisional',
      'Pigmen Vegan EU-REACH',
      'Walk-In Setiap Hari',
    ],
    gallery: {
      eyebrow: 'Karya Pilihan',
      title: 'Pigmen berpadu presisi.',
      subtitle:
        'Jelajahi karya tato kustom terbaru di studio Seminyak kami. Klik foto untuk melihat detail atau pesan gaya serupa.',
      filters: {
        all: 'Semua Gaya',
        cyber: 'Cyber-Organik',
        botanical: 'Botani',
        realism: 'Mikro-Realisme',
        ornamental: 'Ornamental',
        color: 'Neo-Trad Warna',
      },
      bookThisStyle: 'Pesan gaya ini',
      close: 'Tutup pratinjau',
      artistLabel: 'Seniman',
      placementLabel: 'Posisi',
      sizeLabel: 'Ukuran',
      sessionLabel: 'Sesi',
    },
    artists: {
      eyebrow: 'Kolektif Residen',
      title: 'Tiga karakter. Tiga bahasa tinta.',
      subtitle:
        'Setiap karya dimulai dengan sketsa kustom yang menyesuaikan anatomi tubuh, jadwal liburan, dan proses penyembuhan Anda.',
      bookWith: 'Pesan dengan',
      experienceLabel: 'Pengalaman',
      speaksLabel: 'Bahasa',
    },
    booking: {
      eyebrow: 'Booking Langsung DM',
      title: 'Pesan lewat aplikasi favorit Anda.',
      subtitle:
        'Tanpa ribet buat akun. Lengkapi detail sekali saja lalu kirim langsung ke meja studio kami lewat WhatsApp, Instagram DM, atau Facebook DM.',
      steps: [
        {
          title: '01. Kirim konsep Anda',
          detail: 'Pilih gaya, lokasi tubuh, ukuran, dan tanggal kunjungan.',
        },
        {
          title: '02. Estimasi harga & jadwal sketsa',
          detail: 'Tim membalas dalam Bahasa Inggris atau Indonesia dengan harga IDR/USD/EUR.',
        },
        {
          title: '03. Kunci kursi sesi',
          detail: 'Konfirmasi DP atau jadwal walk-in hari yang sama di Seminyak.',
        },
      ],
      form: {
        nameLabel: 'Nama Anda',
        namePlaceholder: 'contoh: Budi Santoso',
        styleLabel: 'Gaya tato',
        artistLabel: 'Seniman pilihan',
        anyArtist: 'Seniman yang tersedia lebih dulu',
        placementLabel: 'Bagian tubuh',
        placementPlaceholder: 'contoh: Lengan bawah, betis, bahu',
        sizeLabel: 'Perkiraan ukuran',
        sizes: ['Kecil (5–10 cm)', 'Sedang (10–20 cm)', 'Besar (20–35 cm)', 'Full Sleeve / Punggung'],
        dateLabel: 'Tanggal pilihan di Bali',
        ideaLabel: 'Ide & catatan referensi',
        ideaPlaceholder: 'Ceritakan motif, warna, cover-up, atau tanggal penerbangan pulang...',
        previewTitle: 'Ringkasan pesan siap kirim',
        copyButton: 'Salin Pesan',
        copiedButton: 'Tersalin',
        sendWhatsApp: 'Pesan di WhatsApp',
        sendInstagram: 'Salin & Instagram DM',
        sendFacebook: 'Salin & Facebook DM',
        dmNote:
          'WhatsApp langsung terbuka terisi otomatis. Untuk Instagram & Facebook DM, pesan disalin otomatis agar tinggal tempel dan kirim.',
        validationError: 'Mohon isi nama dan deskripsi singkat ide tato Anda terlebih dahulu.',
        copiedToast: 'Ringkasan disalin — tinggal tempel di chat DM.',
        templateIntro: 'Halo Nexus Ink Seminyak! Saya ingin memesan sesi tato:',
        templateFields: {
          name: 'Nama',
          style: 'Gaya',
          artist: 'Seniman',
          placement: 'Posisi',
          size: 'Ukuran',
          date: 'Tanggal Pilihan',
          language: 'Bahasa',
          idea: 'Konsep',
        },
      },
    },
    reviews: {
      eyebrow: 'Ulasan Google Asli',
      title: 'Dipercaya wisatawan dunia.',
      googleSummary: 'Rating Google',
      writeReview: 'Tulis Ulasan Google',
      filterAll: 'Semua Bahasa',
      basedOn: 'Berdasarkan 418 ulasan di Seminyak, Bali',
      artistPrefix: 'Seniman:',
    },
    visit: {
      eyebrow: 'Ruang Studio',
      title: 'Temukan kami di pusat Oberoi.',
      addressLabel: 'Alamat',
      hoursLabel: 'Jam Buka',
      walkinsText: 'Walk-in setiap hari · Konsultasi desain gratis',
      openMaps: 'Buka di Google Maps',
      directChannels: 'Saluran Langsung',
      whatsappLabel: 'WhatsApp Studio',
      instagramLabel: 'Instagram',
      facebookLabel: 'Facebook',
      standards: [
        {
          title: 'Sterilisasi standar rumah sakit',
          detail: 'Jarum cartridge tersegel sekali pakai dibuka langsung di depan klien.',
        },
        {
          title: 'Pigmen vegan EU-REACH',
          detail: 'Tinta cerah hipoalergenik yang aman untuk kulit sensitif & iklim tropis.',
        },
        {
          title: 'Perawatan khusus traveler',
          detail: 'Termasuk balutan second-skin tahan napas agar nyaman saat penerbangan.',
        },
      ],
    },
    chat: {
      triggerLabel: 'Bantuan Cepat',
      headerTitle: 'Bantuan Nexus Ink',
      headerSub: 'Jawaban instan · EN & ID',
      greeting:
        'Halo dari Seminyak! Pilih topik di bawah untuk jawaban instan, atau tanyakan soal harga, kebersihan, dan walk-in.',
      placeholder: 'Tanya harga, aftercare, lokasi...',
      send: 'Kirim',
      handoffPrompt: 'Ingin bicara langsung dengan tim?',
      close: 'Tutup chat bantuan',
      topics: [
        {
          id: 'price',
          label: 'Harga & DP',
          reply:
            'Harga minimal mulai sekitar Rp 900.000. Ukuran sedang berkisar Rp 2,5jt–6jt sesuai detail dan warna. Kami terima tunai IDR, kartu, QRIS, dan transfer.',
        },
        {
          id: 'hygiene',
          label: 'Kebersihan & tinta',
          reply:
            '100% jarum steril sekali pakai dibuka di depan Anda, sterilisasi autoklaf penuh, dan pigmen vegan bersertifikat EU-REACH.',
        },
        {
          id: 'walkin',
          label: 'Walk-in & jam buka',
          reply:
            'Kami buka tiap hari pukul 10:00 – 21:00 WITA di Seminyak, Bali. Walk-in tersedia hampir setiap sore.',
        },
        {
          id: 'flight',
          label: 'Renang & penerbangan',
          reply:
            'Kami pasang pelindung second-skin agar Anda nyaman langsung terbang. Hindari laut, kolam renang, dan matahari langsung selama 10–14 hari.',
        },
      ],
      fallbackReply:
        'Terima kasih sudah menghubungi kami! Untuk estimasi pasti atau jadwal sketsa, tekan WhatsApp, Instagram DM, atau Facebook DM di bawah.',
    },
    footer: {
      tagline: 'Studio tato kustom futuristik dan galeri seni tinta di Seminyak, Bali.',
      navigationTitle: 'Jelajahi',
      socialTitle: 'Hubungi',
      copyright: '© 2026 Nexus Ink Seminyak. Hak cipta dilindungi.',
      developedBy: 'Developed by DEAW',
      languageLabel: 'Bahasa',
    },
  },
};
