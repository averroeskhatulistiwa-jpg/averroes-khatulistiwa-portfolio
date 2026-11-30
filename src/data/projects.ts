export type ProjectStatus =
  | 'Ongoing'
  | 'In Development'
  | 'Proposal Submitted — Not Realized'
  | 'Concept Development'
  | 'Completed'
  | 'Educational Project'

export interface LocalizedText {
  en: string
  id: string
}

export interface ProjectLink {
  label: LocalizedText
  url: string
}

export interface ProjectVideo {
  title: string
  youtubeId: string
}

/** A piece of work delivered within a larger project/organization (e.g. a production done inside WA-Tech). */
export interface SubProject {
  title: string
  period?: LocalizedText
  /** Role titles. Stay in English (like skill tags) in both languages. */
  roles: string[]
  /** Public Google Drive folder with the full work. */
  driveUrl?: string
}

export interface Project {
  slug: string
  title: string
  category: LocalizedText
  status: ProjectStatus
  overview: LocalizedText
  contribution: LocalizedText
  /** Factual context for why a project took the shape or outcome it did (e.g. a proposal not realized). */
  context?: LocalizedText
  lessonsLearned: LocalizedText
  links?: ProjectLink[]
  videos?: ProjectVideo[]
  /** Web-optimized activity photos, paths relative to public/ (no leading slash). */
  gallery?: string[]
  /** Cover photo for portfolio tiles, path relative to public/ (no leading slash). */
  cover?: string
  /** 'light' for a bright, text-heavy cover (a slide or banner): the card lays a deeper scrim under its title. */
  coverTone?: 'light'
  /**
   * Monochrome 4:3 cover for the projects list and the project hero, as a base path relative to
   * public/ (no extension): files `<base>-1200.webp` and `<base>-2400.webp` exist.
   */
  coverWide?: string
  /**
   * Optional different photo for the project page's full-bleed hero (same file pattern as
   * `coverWide`); when absent the hero uses `coverWide`.
   */
  coverHero?: string
  /** Latest month of activity (YYYY-MM), used only to order the projects list newest first. */
  lastActive: string
  /** Public Google Drive folder with the fuller body of work for this project. */
  driveUrl?: string
  /** The project's own Instagram account, shown with the project's info on its page. */
  instagram?: { handle: string; url: string }
  /** Individual works delivered inside this project/organization. */
  subProjects?: SubProject[]
}

/** Monochrome status treatment: text tone + whether the dot is filled. */
/** `srcSet` for a project's 4:3 monochrome cover, or undefined when it has none. */
export function wideCover(project: Project) {
  return coverFiles(project.coverWide)
}

/** `srcSet` for the project page hero: its own photo when it has one, else the 4:3 list cover. */
export function heroCover(project: Project) {
  return coverFiles(project.coverHero ?? project.coverWide)
}

function coverFiles(path?: string) {
  if (!path) return undefined
  const base = `/${path}`
  return { src: `${base}-2400.webp`, srcSet: `${base}-1200.webp 1200w, ${base}-2400.webp 2400w` }
}

export const statusTextColor: Record<ProjectStatus, string> = {
  Ongoing: 'text-ink',
  'In Development': 'text-ink',
  'Proposal Submitted — Not Realized': 'text-secondary',
  'Concept Development': 'text-secondary',
  Completed: 'text-ink',
  'Educational Project': 'text-secondary',
}

export const statusIsActive: Record<ProjectStatus, boolean> = {
  Ongoing: true,
  'In Development': true,
  'Proposal Submitted — Not Realized': false,
  'Concept Development': false,
  Completed: false,
  'Educational Project': false,
}

export const projects: Project[] = [
  {
    slug: 'watech-imtion',
    cover: 'images/covers/watech.webp',
    coverWide: 'images/covers/watech-4x3',
    coverHero: 'images/covers/watech-hero',
    lastActive: '2026-08', // CEO term, Sep 2025 – Aug 2026 (experience.ts); still ongoing
    title: 'WA-Tech Imtion',
    category: {
      en: 'Business Development & Organizational Leadership',
      id: 'Pengembangan Bisnis & Kepemimpinan Organisasi',
    },
    status: 'Ongoing',
    overview: {
      en: 'WA-Tech Imtion is a school-based technology, multimedia, and creative initiative under Peacesantren Welas Asih, built to provide digital and creative services while developing practical skills among students.',
      id: 'WA-Tech Imtion adalah inisiatif teknologi, multimedia, dan kreatif berbasis sekolah di bawah Peacesantren Welas Asih, dibangun untuk menyediakan layanan digital dan kreatif sekaligus mengembangkan skill praktis siswa.',
    },
    contribution: {
      en: 'I grew with WA-Tech from Chief Financial Officer to Chief Executive Officer — first owning the money behind each project, then leading the organization’s vision, team, and business direction. The works below are productions I directed or edited inside WA-Tech.',
      id: 'Saya tumbuh bersama WA-Tech dari Chief Financial Officer hingga Chief Executive Officer — mulai dari mengelola keuangan di balik tiap proyek, lalu memimpin visi, tim, dan arah bisnis organisasi. Karya-karya di bawah ini adalah produksi yang saya pimpin atau edit di dalam WA-Tech.',
    },
    lessonsLearned: {
      en: 'Leading WA-Tech Imtion taught me how to balance a long-term vision with the practical realities of running a student-driven organization — from team coordination to keeping services sustainable.',
      id: 'Memimpin WA-Tech Imtion mengajarkan saya cara menyeimbangkan visi jangka panjang dengan realita praktis menjalankan organisasi berbasis siswa — mulai dari koordinasi tim hingga menjaga keberlanjutan layanan.',
    },
    videos: [
      { title: 'Peacetival — Semester 1', youtubeId: '6NCJUI1A9v0' },
      { title: 'Peacetival — Semester 2', youtubeId: 'bBDVhbxneYQ' },
    ],
    gallery: [
      'images/gallery/watech-imtion/01.jpg',
      'images/gallery/watech-imtion/02.jpg',
      'images/gallery/watech-imtion/03.jpg',
      'images/gallery/watech-imtion/04.jpg',
      'images/gallery/watech-imtion/05.jpg',
      'images/gallery/watech-imtion/06.jpg',
    ],
    driveUrl: 'https://drive.google.com/drive/folders/1DAcbbE1QYWxpajvfshETckiLE_ga31dq?usp=sharing',
    instagram: { handle: '@imtiontech', url: 'https://www.instagram.com/imtiontech/' },
    subProjects: [
      {
        title: 'WAHC Kids Vol. 7',
        period: { en: 'December 2025', id: 'Desember 2025' },
        roles: ['Project Director (Tim Media)', 'Video Editor Marketing'],
        driveUrl: 'https://drive.google.com/drive/folders/1eGxNhwMIaf2TyPMmsqsHkwYrxC-IanQ8?usp=sharing',
      },
      {
        title: 'WAHC Kids Vol. 8',
        period: { en: 'June 2026', id: 'Juni 2026' },
        roles: ['Project Director (Tim Media)', 'Video Editor', 'Videographer'],
        driveUrl: 'https://drive.google.com/drive/folders/16BgtcK5ZC1hI3-i-Ltjcnaffan-axxvt?usp=sharing',
      },
      {
        title: 'WAHC Teens Vol. 2',
        period: { en: 'June 2026', id: 'Juni 2026' },
        roles: ['Project Director (Tim Media)', 'Video Editor', 'Videographer'],
        driveUrl: 'https://drive.google.com/drive/folders/1QWKGnrCGRDVBC8Fh9BTl7Kucjz7-B7Lw?usp=sharing',
      },
      {
        title: 'Podcast Narendra',
        period: { en: 'March 2025', id: 'Maret 2025' },
        roles: ['Video Editor'],
        driveUrl: 'https://drive.google.com/drive/folders/1MEIkrV6cWnrb99ZDjGgVAah5rNEJUtcV?usp=sharing',
      },
      {
        title: 'Podcast Perang',
        period: { en: '7 March 2025', id: '7 Maret 2025' },
        roles: ['Video Editor'],
        driveUrl: 'https://drive.google.com/drive/folders/17IKBkiG7qYgLX4ZDblxtJb0Tc1CzOwai?usp=sharing',
      },
      {
        title: 'Graduation Angkasa',
        period: { en: '14 July 2025', id: '14 Juli 2025' },
        roles: ['Operator', 'Video Editor'],
        driveUrl: 'https://drive.google.com/drive/folders/1sYJpkSoI1CWMdz_i5KXxJAIwi0p3U9Sj?usp=sharing',
      },
      {
        title: 'Video Akreditasi',
        period: { en: '22 October 2025', id: '22 Oktober 2025' },
        roles: ['Project Director (Tim Media)', 'Video Editor'],
        driveUrl: 'https://drive.google.com/drive/folders/1-5ZPjDwvA_7cEMRUIXJ1x7-ACUCQHe8O?usp=sharing',
      },
      {
        title: 'Video Marketing (Mr. Zahra)',
        period: { en: '20 November 2025', id: '20 November 2025' },
        roles: ['Project Director (Tim Media)', 'Video Editor'],
        driveUrl: 'https://drive.google.com/drive/folders/1VkyJVOt0ELagGLY6_PD2Q4vB5c8yid4-?usp=sharing',
      },
    ],
  },
  {
    slug: 'ipm',
    cover: 'images/covers/ipm.webp',
    coverWide: 'images/covers/ipm-4x3',
    coverHero: 'images/covers/ipm-hero',
    lastActive: '2026-05', // latest IPM term, Aug 2025 – May 2026 (experience.ts)
    title: 'Ikatan Pelajar Muhammadiyah (IPM)',
    category: {
      en: 'Organizational Leadership & Entrepreneurship',
      id: 'Kepemimpinan Organisasi & Kewirausahaan',
    },
    status: 'Completed',
    overview: {
      en: 'Ikatan Pelajar Muhammadiyah (IPM) is a student organization, where I served in the Creativity & Entrepreneurship Development division (Bidang PKK). Over time I moved through three roles in the division — from Member to Secretary to Head.',
      id: 'Ikatan Pelajar Muhammadiyah (IPM) adalah organisasi pelajar, tempat saya berkiprah di Bidang Pengembangan Kreativitas & Kewirausahaan (PKK). Seiring waktu saya menapaki tiga peran di bidang ini — dari Anggota, Sekretaris, hingga Ketua.',
    },
    contribution: {
      en: 'My core contribution was leadership and bringing change to how the PKK division worked — rebuilding it to be more structured and tidy, with a clearer workflow so programs could run efficiently. Along the way I owned administration, funding letters, accountability reports, and marketing posters, and coordinated the division’s selling and transactions.',
      id: 'Kontribusi utama saya adalah kepemimpinan dan membawa perubahan pada cara kerja Bidang PKK — membangunnya ulang agar lebih terstruktur dan rapi, dengan workflow yang lebih jelas sehingga program berjalan efisien. Sepanjang perjalanan saya memegang administrasi, surat pendanaan, laporan pertanggungjawaban, dan poster marketing, serta mengoordinasikan kegiatan jualan dan transaksi bidang.',
    },
    lessonsLearned: {
      en: 'Growing from member to head of a division taught me that lasting impact comes less from a title and more from building systems people can keep running after you — structure, clear workflow, and documentation that outlasts a single term.',
      id: 'Tumbuh dari anggota menjadi ketua bidang mengajarkan saya bahwa dampak yang bertahan lebih banyak datang dari membangun sistem yang bisa terus dijalankan orang lain setelah kita — struktur, workflow yang jelas, dan dokumentasi yang bertahan melampaui satu periode kepengurusan.',
    },
    gallery: [
      'images/gallery/ipm/01.jpg',
      'images/gallery/ipm/02.jpg',
      'images/gallery/ipm/03.jpg',
      'images/gallery/ipm/04.jpg',
      'images/gallery/ipm/05.jpg',
      'images/gallery/ipm/06.jpg',
    ],
    driveUrl: 'https://drive.google.com/drive/folders/1AbE09npJP0tnLWFwiDt43Y91sFPW9fkq?usp=sharing',
    instagram: { handle: '@pripm_smawelasasih', url: 'https://www.instagram.com/pripm_smawelasasih/' },
  },
  {
    slug: 'gie-pwa',
    cover: 'images/covers/gie-pwa.webp', // the IDX building, monochrome like the rest
    coverWide: 'images/covers/gie-pwa-4x3',
    lastActive: '2026-07', // proposal files dated Apr – Jul 2026; to confirm with Averroes
    title: 'Galeri Investasi Edukasi (GIE PWA)',
    category: {
      en: 'Investment Education & Social Impact',
      id: 'Edukasi Investasi & Dampak Sosial',
    },
    status: 'Proposal Submitted — Not Realized',
    overview: {
      en: 'Galeri Investasi Edukasi (GIE) was a proposed investment education initiative designed to introduce capital market literacy to students at Peacesantren Welas Asih, built as a progressive web app (PWA) to make the program accessible and easy to use.',
      id: 'Galeri Investasi Edukasi (GIE) adalah inisiatif edukasi investasi yang diusulkan untuk memperkenalkan literasi pasar modal kepada santri di Peacesantren Welas Asih, dirancang sebagai progressive web app (PWA) agar program ini mudah diakses dan digunakan.',
    },
    contribution: {
      en: 'I was responsible for developing the concept and writing the proposal, including outlining the program structure and the digital platform that would support it.',
      id: 'Saya bertanggung jawab menyusun konsep dan menulis proposal, termasuk merancang struktur program dan platform digital yang akan mendukungnya.',
    },
    context: {
      en: 'This proposal was ultimately not realized: Peacesantren Welas Asih did not yet meet the Indonesia Stock Exchange’s (IDX) minimum requirement of 500 participants needed to establish a Galeri Investasi.',
      id: 'Proposal ini pada akhirnya tidak terealisasi: jumlah santri di Peacesantren Welas Asih belum memenuhi syarat minimal 500 peserta yang ditetapkan Bursa Efek Indonesia (BEI) untuk mendirikan Galeri Investasi.',
    },
    lessonsLearned: {
      en: 'Not every well-designed initiative gets realized on the first attempt. This experience taught me to understand institutional requirements early and to design programs that can realistically scale to meet them.',
      id: 'Tidak semua inisiatif yang dirancang dengan baik langsung terealisasi pada percobaan pertama. Pengalaman ini mengajarkan saya untuk memahami persyaratan institusional sejak awal dan merancang program yang realistis untuk berkembang memenuhinya.',
    },
    driveUrl: 'https://drive.google.com/drive/folders/1xCfYVySRxs06t3kTlT4yOKk8_fAwyaDP?usp=sharing',
  },
  {
    slug: 'gis-uin',
    cover: 'images/covers/gis-uin.webp',
    coverWide: 'images/covers/gis-uin-4x3',
    lastActive: '2026-02', // internship, 12 Jan – 7 Feb 2026 (experience.ts)
    title: 'Galeri Investasi Syariah UIN SGD Internship',
    category: {
      en: 'Investment Education & Capital Markets',
      id: 'Edukasi Investasi & Pasar Modal',
    },
    status: 'Completed',
    overview: {
      en: 'Galeri Investasi Syariah (GIS) UIN SGD is the sharia investment gallery within the Faculty of Islamic Economics and Business (FEBI) at UIN Sunan Gunung Djati Bandung. During this internship I researched investment-education models and served as a teller at an integrated school bank (bank tefa).',
      id: 'Galeri Investasi Syariah (GIS) UIN SGD adalah galeri investasi syariah di lingkungan Fakultas Ekonomi dan Bisnis Islam (FEBI) UIN Sunan Gunung Djati Bandung. Selama magang ini saya meneliti model edukasi investasi dan bertugas sebagai teller di bank sekolah terintegrasi (bank tefa).',
    },
    contribution: {
      en: 'I researched GIE SMK Al-Hadi as a reference model for a student investment-education body, created the PPT proposal for establishing GIE PWA, and served customers at the school bank. I also helped build a connection between GIS UIN SGD and PWA — both affiliated with IDX West Java — so capital-market education visits could be arranged more easily.',
      id: 'Saya meneliti GIE SMK Al-Hadi sebagai model referensi lembaga edukasi investasi pelajar, membuat PPT proposal pendirian GIE PWA, dan melayani nasabah di bank sekolah. Saya juga membantu membangun koneksi antara GIS UIN SGD dan PWA — yang keduanya terafiliasi dengan IDX Jawa Barat — agar kunjungan edukasi pasar modal bisa lebih mudah diatur.',
    },
    context: {
      en: 'This internship fed directly into the Galeri Investasi Edukasi (GIE PWA) initiative: the research and proposal produced here were the groundwork for bringing capital-market literacy to Peacesantren Welas Asih.',
      id: 'Magang ini langsung menjadi fondasi inisiatif Galeri Investasi Edukasi (GIE PWA): riset dan proposal yang dihasilkan di sini menjadi dasar untuk membawa literasi pasar modal ke Peacesantren Welas Asih.',
    },
    lessonsLearned: {
      en: 'Seeing an established investment gallery up close taught me how institutional partnerships and capital-market literacy actually work on the ground — and how much groundwork a credible proposal really needs.',
      id: 'Melihat langsung galeri investasi yang sudah mapan mengajarkan saya bagaimana kemitraan institusional dan literasi pasar modal benar-benar berjalan di lapangan — serta betapa banyak persiapan yang dibutuhkan sebuah proposal yang kredibel.',
    },
    gallery: [
      'images/gallery/gis-uin/01.jpg',
      'images/gallery/gis-uin/02.jpg',
      'images/gallery/gis-uin/03.jpg',
      'images/gallery/gis-uin/04.jpg',
      'images/gallery/gis-uin/05.jpg',
      'images/gallery/gis-uin/06.jpg',
    ],
    driveUrl: 'https://drive.google.com/drive/folders/1bE3tdLK0Ca5JQa61U8xhZJVEVJ9DuUDS?usp=sharing',
    instagram: { handle: '@gisbeiuinbandung', url: 'https://www.instagram.com/gisbeiuinbandung/' },
  },
  {
    slug: 'amphibi-studio',
    cover: 'images/covers/amphibi-studio.webp',
    coverWide: 'images/covers/amphibi-studio-4x3',
    coverHero: 'images/covers/amphibi-studio-hero',
    lastActive: '2025-05', // internship, 14 Apr – 10 May 2025 (experience.ts)
    title: 'Amphibi Studio Internship',
    category: {
      en: 'Multimedia & Video Production',
      id: 'Multimedia & Produksi Video',
    },
    status: 'Completed',
    overview: {
      en: 'Amphibi Studio (PT. Amphibi Studio Motionema) is a Bandung-based multimedia production house focused on video, animation, and audiovisual content since 3 March 2012. Founded by Rizky Budi Ramdhani and Faikar Izzani, it serves corporate, brand, and institutional clients both locally and globally. I joined as a Video Editor intern.',
      id: 'Amphibi Studio (PT. Amphibi Studio Motionema) adalah rumah produksi multimedia asal Bandung yang berfokus pada pembuatan video, animasi, dan konten audiovisual sejak 3 Maret 2012. Didirikan oleh Rizky Budi Ramdhani dan Faikar Izzani, studio ini melayani klien perusahaan, merek, dan institusi baik lokal maupun global. Saya bergabung sebagai Video Editor magang.',
    },
    contribution: {
      en: 'As a Video Editor, I developed editing concept strategies and handled the editing and finishing of video projects. As part of the Fulldome Digital research team, I produced a 60+ slide deck from the research — designed to be applied at my school, which also runs a fulldome digital — along with a Behind The Scenes (BTS) video of the storyboard production.',
      id: 'Sebagai Video Editor, saya menyusun strategi konsep editing serta menangani editing dan finishing video project. Sebagai bagian dari tim riset Fulldome Digital, saya membuat PPT 60+ slide dari hasil riset — dirancang untuk diterapkan di sekolah saya yang juga memiliki fulldome digital — beserta video Behind The Scenes (BTS) proses pembuatan storyboard.',
    },
    lessonsLearned: {
      en: 'Working inside a professional studio sharpened my eye for visual aesthetics and showed me how a clear editing concept carries a video from raw footage to a finished piece — and how research can be translated into something a real audience can use.',
      id: 'Bekerja di studio profesional mengasah kepekaan saya terhadap estetika visual dan menunjukkan bagaimana konsep editing yang jelas membawa sebuah video dari footage mentah hingga menjadi karya jadi — serta bagaimana riset bisa diterjemahkan menjadi sesuatu yang bisa digunakan audiens nyata.',
    },
    links: [
      { label: { en: 'Amphibi Studio website', id: 'Situs Amphibi Studio' }, url: 'https://amphibistudio.com/' },
      {
        label: { en: 'Behind The Scenes (Instagram)', id: 'Behind The Scenes (Instagram)' },
        url: 'https://www.instagram.com/p/DJV-lYayy0w/',
      },
    ],
    gallery: ['images/gallery/amphibi-studio/01.jpg', 'images/gallery/amphibi-studio/02.jpg'],
    driveUrl: 'https://drive.google.com/drive/folders/19cRtwXOdy8VBKu978j2BgBrvBLrC2zJ2?usp=sharing',
    instagram: { handle: '@amphibi_studio', url: 'https://www.instagram.com/amphibi_studio/' },
  },
]
