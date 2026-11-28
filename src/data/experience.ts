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
    id: 'watech-ceo',
    organization: 'WA-Tech Imtion',
    affiliation: 'Peacesantren Welas Asih',
    type: 'Business',
    period: { en: 'September 2025 – August 2026', id: 'September 2025 – Agustus 2026' },
    positions: [{ en: 'Chief Executive Officer (CEO)', id: 'Chief Executive Officer (CEO)' }],
    description: {
      en: 'As CEO I set the direction of the whole organization — turning WA-Tech Imtion from a set of services into a coordinated multimedia business and keeping every unit aligned with one strategy.',
      id: 'Sebagai CEO saya menentukan arah keseluruhan organisasi — mengubah WA-Tech Imtion dari sekumpulan layanan menjadi bisnis multimedia yang terkoordinasi dan menjaga setiap unit selaras dengan satu strategi.',
    },
    responsibilities: [
      {
        en: 'Formulating the company’s long-term vision & mission in multimedia — ensuring every business unit (video production, audio, marketing, distribution) runs efficiently and in line with strategy',
        id: 'Merumuskan visi & misi jangka panjang perusahaan di bidang multimedia — memastikan semua unit bisnis (produksi video, audio, pemasaran, distribusi) berjalan efisien dan selaras strategi',
      },
      {
        en: 'Monitoring financial performance, profitability, cash flow, and the ROI of multimedia projects',
        id: 'Memantau performa keuangan, profitabilitas, aliran kas, dan ROI dari proyek-proyek multimedia',
      },
      {
        en: 'Building a work environment that sustains motivation, work ethic, and the professional growth of members',
        id: 'Membina lingkungan kerja yang menjaga motivasi, etika kerja, dan pertumbuhan profesional anggota',
      },
    ],
    skills: [
      'Leadership',
      'Business Development',
      'Strategic Planning',
      'Team Coordination',
      'Entrepreneurship',
      'Financial Oversight',
    ],
  },
  {
    id: 'ipm-ketua',
    organization: 'Ikatan Pelajar Muhammadiyah (IPM)',
    affiliation: 'Bidang Pengembangan Kreativitas & Kewirausahaan (PKK)',
    type: 'Organization',
    period: { en: 'August 2025 – May 2026', id: 'Agustus 2025 – Mei 2026' },
    positions: [
      {
        en: 'Head of Creativity & Entrepreneurship Development (PKK)',
        id: 'Ketua Bidang Pengembangan Kreativitas & Kewirausahaan (PKK)',
      },
    ],
    description: {
      en: 'Leading the PKK division: rebuilding how the division works so programs run with a clearer structure and workflow, and taking ownership of planning, oversight, and evaluation.',
      id: 'Memimpin Bidang PKK: membangun ulang cara kerja bidang agar program berjalan dengan struktur dan alur yang lebih jelas, serta memegang tanggung jawab perencanaan, pengawasan, dan evaluasi.',
    },
    responsibilities: [
      {
        en: 'Building a new system for the division so programs run more efficiently',
        id: 'Membuat sistem baru pada bidang agar program kerja berjalan lebih efisien',
      },
      {
        en: 'Leading the planning and execution of the creativity & entrepreneurship programs',
        id: 'Memimpin perencanaan dan pelaksanaan program bidang kreativitas & kewirausahaan',
      },
      {
        en: 'Overseeing each activity so it runs to plan, ensuring process efficiency',
        id: 'Mengawasi tiap kegiatan agar berjalan sesuai rencana, memastikan efisiensi proses',
      },
      {
        en: 'Evaluating every PKK activity together with the members',
        id: 'Mengevaluasi setiap kegiatan bidang PKK bersama anggota',
      },
    ],
    skills: ['Leadership', 'Program Management', 'System Design', 'Team Coordination', 'Evaluation'],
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
  {
    id: 'ipm-sekretaris',
    organization: 'Ikatan Pelajar Muhammadiyah (IPM)',
    affiliation: 'Bidang Pengembangan Kreativitas & Kewirausahaan (PKK)',
    type: 'Organization',
    period: { en: 'February 2024 – June 2025', id: 'Februari 2024 – Juni 2025' },
    positions: [
      {
        en: 'Secretary of Creativity & Entrepreneurship Development (PKK)',
        id: 'Sekretaris Bidang Pengembangan Kreativitas & Kewirausahaan (PKK)',
      },
    ],
    description: {
      en: 'Keeping the PKK division organised — owning schedules, funding letters, meeting notes, and accountability reports that kept programs documented and on track.',
      id: 'Menjaga Bidang PKK tetap terorganisir — memegang penjadwalan, surat pendanaan, notulen rapat, dan laporan pertanggungjawaban yang membuat program terdokumentasi dan sesuai rencana.',
    },
    responsibilities: [
      {
        en: 'Setting the activity schedule and reminding the team of program timelines',
        id: 'Menyusun jadwal kegiatan dan mengingatkan tim tentang timeline program kerja',
      },
      {
        en: 'Drafting funding-request letters for programs',
        id: 'Membuat surat pengajuan dana program kerja',
      },
      {
        en: 'Taking meeting notes (minutes) at every PKK division meeting',
        id: 'Membuat notulen (catatan hasil rapat) setiap kali ada rapat bidang PKK',
      },
      {
        en: 'Compiling reports of studies or academic activities',
        id: 'Menyusun laporan hasil kajian atau kegiatan ilmiah',
      },
      {
        en: 'Writing the written accountability reports (LPJ) for PKK activities',
        id: 'Membuat laporan pertanggungjawaban kegiatan PKK secara tertulis',
      },
      {
        en: 'Designing product marketing posters',
        id: 'Membuat poster marketing product',
      },
    ],
    skills: ['Administration', 'Scheduling', 'Report Writing', 'Meeting Minutes', 'Poster Design'],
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
    id: 'watech-cfo',
    organization: 'WA-Tech Imtion',
    affiliation: 'Peacesantren Welas Asih',
    type: 'Business',
    period: { en: 'October 2024 – September 2025', id: 'Oktober 2024 – September 2025' },
    positions: [{ en: 'Chief Financial Officer (CFO)', id: 'Chief Financial Officer (CFO)' }],
    description: {
      en: 'Before leading WA-Tech, I ran its finances as CFO — tracking the money behind every project, keeping simple financial reports, and making sure each member was paid per project. This hands-on view of the numbers is what I later built the CEO strategy on.',
      id: 'Sebelum memimpin WA-Tech, saya mengelola keuangannya sebagai CFO — menelusuri uang di balik setiap proyek, menjaga laporan keuangan sederhana, dan memastikan tiap anggota dibayar per proyek. Pemahaman langsung atas angka inilah yang kemudian menjadi dasar strategi saya sebagai CEO.',
    },
    responsibilities: [
      {
        en: 'Managing project cash flow and producing simple financial-report summaries',
        id: 'Mengatur arus kas proyek dan membuat ringkasan laporan keuangan sederhana',
      },
      {
        en: 'Recording the profit from each project delivered',
        id: 'Mendata profit dari projek yang dikerjakan',
      },
      {
        en: 'Recording the expenses needed by the WA-Tech team',
        id: 'Mendata expense dari keperluan yang dibutuhkan oleh tim WA-Tech',
      },
      {
        en: 'Responsible for distributing per-project pay to all WA-Tech members',
        id: 'Bertanggung jawab membagikan gaji per-proyek kepada seluruh anggota WA-Tech',
      },
      {
        en: 'Responsible for holding and allocating funds for company needs',
        id: 'Bertanggung jawab menyimpan dan mengalokasikan dana untuk keperluan perusahaan',
      },
    ],
    skills: ['Financial Management', 'Cash Flow Management', 'Budgeting', 'Bookkeeping', 'Payroll'],
  },
  {
    id: 'ipm-anggota',
    organization: 'Ikatan Pelajar Muhammadiyah (IPM)',
    affiliation: 'Bidang Pengembangan Kreativitas & Kewirausahaan (PKK)',
    type: 'Organization',
    period: { en: 'July 2024 – February 2025', id: 'Juli 2024 – Februari 2025' },
    positions: [
      {
        en: 'Member of Creativity & Entrepreneurship Development (PKK)',
        id: 'Anggota Bidang Pengembangan Kreativitas & Kewirausahaan (PKK)',
      },
    ],
    description: {
      en: 'My start in the PKK division — carrying out assignments from the division’s leads and coordinating the day-to-day selling and transactions that the entrepreneurship programs ran on.',
      id: 'Awal perjalanan saya di Bidang PKK — menjalankan tugas dari pengurus bidang dan mengoordinasikan kegiatan jualan serta transaksi harian yang menjadi tulang punggung program kewirausahaan.',
    },
    responsibilities: [
      { en: 'Carrying out assignments from the division’s leads', id: 'Menjalankan tugas dari pengurus bidang' },
      {
        en: 'Coordinating selling and transaction duties',
        id: 'Mengoordinasikan tugas jualan/transaksi',
      },
    ],
    skills: ['Teamwork', 'Sales Coordination', 'Execution'],
  },
]
