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
}

export const statusTextColor: Record<ProjectStatus, string> = {
  Ongoing: 'text-accent-secondary',
  'In Development': 'text-accent-primary',
  'Proposal Submitted — Not Realized': 'text-secondary',
  'Concept Development': 'text-primary',
  Completed: 'text-accent-secondary',
  'Educational Project': 'text-primary',
}

export const projects: Project[] = [
  {
    slug: 'watech-imtion',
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
      en: 'As Chief Executive Officer, I lead the organization’s vision, manage day-to-day activities, coordinate the team, and support the development of digital services and the broader business direction.',
      id: 'Sebagai Chief Executive Officer, saya memimpin visi organisasi, mengelola kegiatan sehari-hari, mengoordinasikan tim, serta mendukung pengembangan layanan digital dan arah bisnis secara keseluruhan.',
    },
    lessonsLearned: {
      en: 'Leading WA-Tech Imtion taught me how to balance a long-term vision with the practical realities of running a student-driven organization — from team coordination to keeping services sustainable.',
      id: 'Memimpin WA-Tech Imtion mengajarkan saya cara menyeimbangkan visi jangka panjang dengan realita praktis menjalankan organisasi berbasis siswa — mulai dari koordinasi tim hingga menjaga keberlanjutan layanan.',
    },
    videos: [
      { title: 'Peacetival — Semester 1', youtubeId: '6NCJUI1A9v0' },
      { title: 'Peacetival — Semester 2', youtubeId: 'bBDVhbxneYQ' },
    ],
  },
  {
    slug: 'gie-pwa',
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
  },
  {
    slug: 'amphibi-studio',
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
  },
  {
    slug: 'gis-uin',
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
  },
]
