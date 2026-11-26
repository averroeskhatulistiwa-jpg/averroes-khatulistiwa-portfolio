export interface LocalizedText {
  en: string
  id: string
}

export interface ExperienceEntry {
  id: string
  organization: string
  affiliation?: string
  /** Fixed English label shown as a badge, e.g. "Internship". Stays English in both languages. */
  type?: string
  period?: LocalizedText
  positions: LocalizedText[]
  description: LocalizedText
  responsibilities?: LocalizedText[]
  skills?: string[]
}

export const experience: ExperienceEntry[] = [
  {
    id: 'watech-imtion',
    organization: 'WA-Tech Imtion',
    affiliation: 'Peacesantren Welas Asih',
    positions: [{ en: 'Chief Executive Officer (CEO)', id: 'Chief Executive Officer (CEO)' }],
    description: {
      en: 'A school-based technology, multimedia, and creative initiative providing digital and creative services while developing students’ practical skills.',
      id: 'Inisiatif teknologi, multimedia, dan kreatif berbasis sekolah yang menyediakan layanan digital & kreatif sekaligus mengembangkan skill praktis siswa.',
    },
    responsibilities: [
      { en: 'Developing the organization’s vision', id: 'Mengembangkan visi organisasi' },
      { en: 'Managing day-to-day activities', id: 'Mengelola kegiatan' },
      { en: 'Coordinating the team', id: 'Koordinasi tim' },
      { en: 'Developing digital services', id: 'Pengembangan layanan digital' },
      { en: 'Supporting business development', id: 'Mendukung pengembangan bisnis' },
    ],
    skills: [
      'Leadership',
      'Business Development',
      'Project Management',
      'Strategic Planning',
      'Team Coordination',
      'Entrepreneurship',
      'Digital Business',
    ],
  },
  {
    id: 'ipm',
    organization: 'Ikatan Pelajar Muhammadiyah (IPM)',
    positions: [
      { en: 'Member', id: 'Anggota' },
      { en: 'Secretary', id: 'Sekretaris' },
      {
        en: 'Head of Creativity & Entrepreneurship Development (PKK)',
        id: 'Ketua Bidang Pengembangan Kreativitas dan Kewirausahaan (PKK)',
      },
    ],
    description: {
      en: 'Involved in student organization activities, program planning, and initiatives that encouraged collaboration and student participation.',
      id: 'Keterlibatan dalam kegiatan organisasi pelajar, perencanaan program, dan inisiatif yang mendorong kolaborasi serta partisipasi siswa.',
    },
  },
  {
    id: 'amphibi-studio',
    organization: 'Amphibi Studio',
    affiliation: 'PT. Amphibi Studio Motionema',
    type: 'Internship',
    period: { en: '14 April – 10 May 2025', id: '14 April – 10 Mei 2025' },
    positions: [{ en: 'Video Editor (Intern)', id: 'Video Editor (Magang)' }],
    description: {
      en: 'A Bandung-based multimedia production house focused on video, animation, and audiovisual content. During this internship I worked on video editing and joined the Fulldome Digital research team.',
      id: 'Rumah produksi multimedia asal Bandung yang berfokus pada video, animasi, dan konten audiovisual. Selama magang ini saya menangani editing video dan bergabung dengan tim riset Fulldome Digital.',
    },
    responsibilities: [
      { en: 'Developing editing concept strategies', id: 'Menyusun strategi konsep editing' },
      { en: 'Editing and finishing video projects', id: 'Editing dan finishing hasil video project' },
      {
        en: 'Joining the Fulldome Digital research team and preparing a deck applicable to my school’s own fulldome digital',
        id: 'Bergabung di tim riset Fulldome Digital dan menyusun PPT yang dapat diaplikasikan pada fulldome digital di sekolah saya',
      },
    ],
    skills: ['Video Editing', 'Graphic Design', 'Visual Aesthetics', 'Research', 'Presentation Design'],
  },
  {
    id: 'gis-uin',
    organization: 'Galeri Investasi Syariah UIN Sunan Gunung Djati',
    affiliation: 'Fakultas Ekonomi dan Bisnis Islam (FEBI)',
    type: 'Internship',
    period: { en: '12 January – 7 February 2026', id: '12 Januari – 7 Februari 2026' },
    positions: [
      {
        en: 'Researcher (GIE SMK Al-Hadi) & Bank Tefa Teller (Intern)',
        id: 'Peneliti (GIE SMK Al-Hadi) & Teller Bank Tefa (Magang)',
      },
    ],
    description: {
      en: 'Galeri Investasi Syariah (GIS) within the Faculty of Islamic Economics and Business (FEBI), UIN Sunan Gunung Djati Bandung. My internship centred on investment-education research and hands-on service at an integrated school bank.',
      id: 'Galeri Investasi Syariah (GIS) di lingkungan Fakultas Ekonomi dan Bisnis Islam (FEBI), UIN Sunan Gunung Djati Bandung. Magang saya berfokus pada riset edukasi investasi dan praktik pelayanan di bank sekolah terintegrasi.',
    },
    responsibilities: [
      {
        en: 'Researching GIE SMK Al-Hadi as a model investment-education body for santri, to be applied at PWA',
        id: 'Meneliti organisasi GIE SMK Al-Hadi sebagai contoh lembaga edukasi investasi bagi santri yang akan diterapkan di PWA',
      },
      {
        en: 'Creating the PPT proposal for establishing Galeri Investasi Edukasi Peacesantren Welas Asih (GIE PWA)',
        id: 'Membuat PPT proposal pendirian Galeri Investasi Edukasi Peacesantren Welas Asih (GIE PWA)',
      },
      {
        en: 'Serving customers transacting at the school bank (bank tefa)',
        id: 'Melayani nasabah yang bertransaksi di bank tefa',
      },
    ],
    skills: ['Communication', 'Stakeholder Engagement', 'Capital Market Literacy', 'Research', 'Proposal Writing'],
  },
]
