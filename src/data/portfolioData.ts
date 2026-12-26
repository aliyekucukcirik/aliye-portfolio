export type Lang = 'tr' | 'en'
export type ProjectCategory = 'all' | 'web' | 'mobile' | '3d-ui'

export interface ProjectItem {
  id: string
  category: Exclude<ProjectCategory, 'all'>
  featured?: boolean
  badge: { tr: string; en: string }
  title: { tr: string; en: string }
  description: { tr: string; en: string }
  highlights: { tr: string[]; en: string[] }
  tech: string[]
  githubUrl?: string
  liveUrl?: string
  accent: string
}

export const PROFILE = {
  name: 'Aliye Küçükcırık',
  email: 'aliyekucukcirik@gmail.com',
  github: 'https://github.com/aliyekucukcirik',
  linkedin: 'https://www.linkedin.com/in/aliyekucukcirik/',
  location: { tr: 'Samsun, Türkiye', en: 'Samsun, Turkey' },
}

export const COPY = {
  tr: {
    nav: {
      about: 'Hakkımda',
      projects: 'Projeler',
      experience: 'Deneyim & Eğitim',
      skills: 'Yetenekler',
      contact: 'İletişim',
      cta: 'İletişime Geç',
    },
    hero: {
      status: 'Yeni Fırsatlara Açık • Junior Front-End / Uzun Dönem Staj',
      role: 'Front-End Developer & UI/UX Designer',
      bio: 'Samsun Üniversitesi Ön Yüz Yazılım Geliştirme son sınıf öğrencisiyim. Figma tasarımlarını React, TypeScript, Tailwind CSS, Bootstrap 5 ve Flutter ile modern, hızlı ve kullanıcı odaklı web & mobil ürünlere dönüştürüyorum.',
      btnProjects: 'Projelerimi İncele',
      btnGithub: 'GitHub Profilim',
      cardTitle: 'Geliştirici Özeti',
      stats: [
        { value: '8+', label: 'Öne Çıkan Proje' },
        { value: 'Web & Mobil', label: 'React + Flutter' },
        { value: 'Worksoft', label: 'Staj Deneyimi' },
        { value: 'UI / UX', label: 'Figma → Kod' },
      ],
    },
    projects: {
      eyebrow: 'SEÇİLİ ÇALIŞMALARIM',
      title: 'Öne Çıkan Projeler',
      subtitle:
        'Full-stack web platformlarından canlı çevirili WebRTC mobil uygulamalara ve 3D deneyimlere kadar geliştirdiğim gerçek projeler.',
      filters: {
        all: 'Tümü',
        web: 'Web & Full-Stack',
        mobile: 'Mobil (Flutter)',
        '3d-ui': '3D & UI/UX',
      },
      liveBtn: 'Canlı Demo',
      codeBtn: 'GitHub Kodu',
      privateBadge: 'Özel Repo / Talep Üzerine',
    },
    experience: {
      eyebrow: 'YOLCULUĞUM',
      title: 'Deneyim, Eğitim & Sertifikalar',
      subtitle: 'Sektörel staj deneyimim, akademik geçmişim ve topluluk liderliğim.',
      items: [
        {
          period: 'Temmuz 2026 – Ağustos 2026',
          type: 'Staj Deneyimi',
          title: 'Front-End Developer Intern',
          org: 'WORKSOFT Yazılım San. Tic. Ltd. Şti.',
          points: [
            'Mevcut Personellerim uygulamasını inceleyerek Figma üzerinde modern UI/UX yeniden tasarımı hazırladım.',
            'Onaylanan tasarımı React ve Bootstrap 5 kullanarak gerçek uygulama bileşenlerine dönüştürdüm.',
            'Şirkete ait diğer dijital ürünler için kullanıcı deneyimi ve arayüz geliştirme önerileri sundum.',
          ],
        },
        {
          period: '2025 – 2027 (Son Sınıf)',
          type: 'Eğitim & Topluluk',
          title: 'Ön Yüz Yazılım Geliştirme (Ön Lisans)',
          org: 'Samsun Üniversitesi',
          points: [
            'Bilişim Teknolojileri Topluluğu — Kurucu Ekip & Yönetim Kurulu Üyesi.',
            'Teknik gezi organizasyonları, Bilişim Sergisi proje sunumu ve ÜNİDES proje yazım süreçlerinde aktif görev.',
            'TÜBİTAK 2209-A kapsamında ÜNİDESTEK üniversite öğrenci destek mobil uygulaması analiz ve prototip çalışması.',
          ],
        },
      ],
      certsTitle: 'BTK Akademi Sertifikaları',
      certs: [
        'Git ve GitHub',
        'Pardus Arayüz Kullanımı',
        'İletişim ve Network Yönetimi',
        'Etkili İletişim Stratejileri',
      ],
    },
    skills: {
      eyebrow: 'TEKNOLOJİ YIĞINIM',
      title: 'Kullandığım Araçlar & Teknolojiler',
      subtitle: 'Tasarım sistemlerinden REST API entegrasyonlarına ve veritabanına kadar uçtan uca geliştirme yetkinliklerim.',
      groups: [
        {
          title: 'Front-End & 3D Web',
          items: ['React 19', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap 5', 'Three.js', 'Vite'],
        },
        {
          title: 'Mobil & UI/UX Tasarım',
          items: ['Flutter', 'Dart', 'Figma', 'UI/UX Tasarım', 'Responsive Design', 'WebRTC', 'Glassmorphism'],
        },
        {
          title: 'Backend, API & Araçlar',
          items: ['REST API Entegrasyonu', 'Node.js / Express', 'Microsoft SQL Server', 'Firebase / Firestore', 'SQLite', 'Git & GitHub', 'Vercel'],
        },
      ],
    },
    contact: {
      eyebrow: 'BİRLİKTE ÇALIŞALIM',
      title: 'Yeni Fırsatlara & Projelere Açığım',
      subtitle:
        'Junior Front-End Developer, uzun dönem staj veya yarı zamanlı geliştirici pozisyonları için bana doğrudan ulaşabilirsiniz.',
      copyEmail: 'E-postayı Kopyala',
      copied: 'Kopyalandı!',
      sendMail: 'E-posta Gönder',
      footer: 'React, TypeScript ve Tailwind CSS ile sevgiyle geliştirildi.',
    },
  },
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      experience: 'Experience',
      skills: 'Skills',
      contact: 'Contact',
      cta: 'Get in Touch',
    },
    hero: {
      status: 'Open to Work • Junior Front-End / Internship',
      role: 'Front-End Developer & UI/UX Designer',
      bio: 'Final-year Front-End Software Development student at Samsun University. I turn Figma designs into modern, responsive web and mobile products using React, TypeScript, Tailwind CSS, Bootstrap 5, and Flutter.',
      btnProjects: 'Explore Projects',
      btnGithub: 'GitHub Profile',
      cardTitle: 'Developer Snapshot',
      stats: [
        { value: '8+', label: 'Featured Projects' },
        { value: 'Web & Mobile', label: 'React + Flutter' },
        { value: 'Worksoft', label: 'Internship' },
        { value: 'UI / UX', label: 'Figma → Code' },
      ],
    },
    projects: {
      eyebrow: 'SELECTED WORK',
      title: 'Featured Projects',
      subtitle:
        'Real-world projects spanning full-stack web platforms, live-translated WebRTC mobile apps, and interactive 3D web experiences.',
      filters: {
        all: 'All',
        web: 'Web & Full-Stack',
        mobile: 'Mobile (Flutter)',
        '3d-ui': '3D & UI/UX',
      },
      liveBtn: 'Live Demo',
      codeBtn: 'Source Code',
      privateBadge: 'Private Repo / On Request',
    },
    experience: {
      eyebrow: 'JOURNEY',
      title: 'Experience, Education & Certificates',
      subtitle: 'Industry internship experience, academic background, and student tech community leadership.',
      items: [
        {
          period: 'July 2026 – August 2026',
          type: 'Internship',
          title: 'Front-End Developer Intern',
          org: 'WORKSOFT Yazılım San. Tic. Ltd. Şti.',
          points: [
            'Analyzed the production Personellerim HR application and designed an improved UI/UX refresh in Figma.',
            'Implemented approved interface screens into production-ready components using React and Bootstrap 5.',
            'Contributed UX/UI enhancement proposals across additional company applications.',
          ],
        },
        {
          period: '2025 – 2027 (Final Year)',
          type: 'Education & Leadership',
          title: 'Front-End Software Development (Associate Degree)',
          org: 'Samsun University',
          points: [
            'Founding Board Member of the Information Technology Student Society.',
            'Organized technical industry visits, presented at the University Tech Exhibition, and contributed to ÜNİDES proposals.',
            'Led analysis, UI/UX design, and prototyping for ÜNİDESTEK (TÜBİTAK 2209-A student support mobile app submission).',
          ],
        },
      ],
      certsTitle: 'BTK Academy Certificates',
      certs: [
        'Git & GitHub',
        'Pardus Interface Usage',
        'Communication & Network Management',
        'Effective Communication Strategies',
      ],
    },
    skills: {
      eyebrow: 'TECH STACK',
      title: 'Tools & Technologies',
      subtitle: 'End-to-end capabilities from UI design systems to REST API integration and databases.',
      groups: [
        {
          title: 'Front-End & 3D Web',
          items: ['React 19', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap 5', 'Three.js', 'Vite'],
        },
        {
          title: 'Mobile & UI/UX Design',
          items: ['Flutter', 'Dart', 'Figma', 'UI/UX Design', 'Responsive Design', 'WebRTC', 'Glassmorphism'],
        },
        {
          title: 'Backend, APIs & Tools',
          items: ['REST API Integration', 'Node.js / Express', 'Microsoft SQL Server', 'Firebase / Firestore', 'SQLite', 'Git & GitHub', 'Vercel'],
        },
      ],
    },
    contact: {
      eyebrow: "LET'S CONNECT",
      title: 'Open to New Opportunities',
      subtitle:
        'Available for Junior Front-End Developer, long-term internship, or part-time developer roles. Feel free to reach out directly.',
      copyEmail: 'Copy Email',
      copied: 'Copied!',
      sendMail: 'Send Email',
      footer: 'Crafted with React, TypeScript & Tailwind CSS.',
    },
  },
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kodatlas',
    category: 'web',
    featured: true,
    badge: { tr: 'Full-Stack + Mobil', en: 'Full-Stack + Mobile' },
    title: {
      tr: 'KodAtlas — Yazılım Eğitim Platformu',
      en: 'KodAtlas — Software Learning Platform',
    },
    description: {
      tr: 'React 19, TypeScript ve Tailwind CSS web arayüzünü; Express + SQLite REST API backend’i ve Flutter mobil uygulamasıyla birleştiren kapsamlı eğitim platformu.',
      en: 'Comprehensive learning platform combining a React 19, TypeScript & Tailwind CSS web app with an Express/SQLite REST API and a companion Flutter mobile app.',
    },
    highlights: {
      tr: ['69 kavram & 10 canlı görsel simülasyon', 'Canlı JS çalıştırıcı & SVG kavram grafiği', 'Sunucu taraflı quiz doğrulama & CRUD'],
      en: ['69 concepts & 10 live visual simulations', 'Interactive JS runner & SVG concept graph', 'Server-side quiz validation & CRUD'],
    },
    tech: ['React 19', 'TypeScript', 'Tailwind CSS', 'Node.js / Express', 'SQLite', 'Flutter'],
    githubUrl: 'https://github.com/aliyekucukcirik/KodAtlas-Yazilim-Egitim-Platformu',
    accent: 'from-cyan-400/20 to-indigo-500/20',
  },
  {
    id: 'lingomeet',
    category: 'mobile',
    featured: true,
    badge: { tr: 'WebRTC & Canlı Çeviri', en: 'WebRTC & Live Translation' },
    title: {
      tr: 'LingoMeet — Canlı Çevirili Toplantı',
      en: 'LingoMeet — Live-Translated Video Meetings',
    },
    description: {
      tr: 'Flutter, WebRTC ve Cloud Firestore ile geliştirilen, 9 dilde gerçek zamanlı altyazı ve seslendirme (TTS/STT) sunan çok katılımcılı görüntülü toplantı uygulaması.',
      en: 'Multi-participant WebRTC video conferencing app built with Flutter & Cloud Firestore featuring real-time subtitles and voice dubbing across 9 languages.',
    },
    highlights: {
      tr: ['WebRTC çoklu görüntülü/sesli görüşme', '9 dilde anlık çeviri, altyazı & seslendirme', 'Ekran paylaşımı & çevirili sohbet'],
      en: ['WebRTC mesh audio/video conferencing', 'Real-time translation & dubbing in 9 languages', 'Screen sharing & translated live chat'],
    },
    tech: ['Flutter', 'Dart', 'WebRTC', 'Cloud Firestore', 'Speech-to-Text', 'TTS'],
    githubUrl: 'https://github.com/aliyekucukcirik/lingomeet',
    accent: 'from-violet-500/20 to-fuchsia-500/20',
  },
  {
    id: 'yarim-kalan-yarinlar',
    category: '3d-ui',
    featured: true,
    badge: { tr: 'Canlı 3D Web Deneyimi', en: 'Live 3D Web Experience' },
    title: {
      tr: 'Yarım Kalan Yarınlar 3D',
      en: 'Unfinished Tomorrows 3D',
    },
    description: {
      tr: 'Three.js WebGL partikül sistemi, glassmorphism arayüz ve ambiyans sesleriyle geliştirilen interaktif 3D farkındalık ve anma web deneyimi.',
      en: 'Interactive 3D awareness and memorial web experience built with a Three.js WebGL morphing particle system, glassmorphism UI, and ambient audio.',
    },
    highlights: {
      tr: ['5 farklı 3D sembolik partikül formu', 'Özel HTML5 Canvas ışıltılı sprite dokuları', 'Etkileşimli anma duvarı & Vercel yayını'],
      en: ['5 selectable 3D morphing particle forms', 'Custom HTML5 Canvas glow sprite textures', 'Interactive tribute wall live on Vercel'],
    },
    tech: ['Three.js', 'WebGL', 'Tailwind CSS', 'JavaScript', 'Glassmorphism'],
    githubUrl: 'https://github.com/aliyekucukcirik/yarim-kalan-yarinlar-3d',
    liveUrl: 'https://yarim-kalan-yarinlar-3d.vercel.app/',
    accent: 'from-amber-400/20 to-rose-500/20',
  },
  {
    id: 'ferhatspor',
    category: 'web',
    featured: true,
    badge: { tr: 'Bilişim Sergisi Projesi', en: 'Tech Exhibition Project' },
    title: {
      tr: 'Ferhat Spor — Futbol Analiz Platformu',
      en: 'Ferhat Spor — Football Analytics Portal',
    },
    description: {
      tr: 'Samsun Üniversitesi Bilişim Sergisi’nde sunulan; Bootstrap 5, modern CSS ve özel JavaScript grafik/UI bileşenleriyle geliştirilmiş çok sayfalı spor analiz platformu.',
      en: 'Multi-page football analytics, match archive, and store platform presented at Samsun University Tech Exhibition, built with Bootstrap 5 and custom JS plugins.',
    },
    highlights: {
      tr: ['Maç arşivi, mağaza ve kullanıcı hesap akışları', 'Özel JS grafik & etkileşimli arayüz bileşenleri', 'Tam responsive Bootstrap 5 tasarımı'],
      en: ['Match archive, store & account workflows', 'Custom JS chart & interactive UI plugins', 'Fully responsive Bootstrap 5 architecture'],
    },
    tech: ['Bootstrap 5', 'HTML5', 'CSS3', 'JavaScript', 'UI/UX'],
    githubUrl: 'https://github.com/aliyekucukcirik/ferhatSpor1',
    accent: 'from-emerald-400/20 to-cyan-500/20',
  },
  {
    id: 'akademisyen-portfoyu',
    category: '3d-ui',
    badge: { tr: 'Canlı Responsive Site', en: 'Live Responsive Site' },
    title: {
      tr: 'Akademisyen Portföyü',
      en: 'Academic Personal Portfolio',
    },
    description: {
      tr: 'Dr. Öğr. Üyesi Pelin Durmuş Hocaoğlu için akademik yayınlar, deri atölyesi vitrini ve köşe yazılarını bir araya getiren çok sayfalı responsive web sitesi.',
      en: 'Multi-page responsive web portfolio showcasing academic publications, a leather craft workshop showcase, and newspaper columns.',
    },
    highlights: {
      tr: ['6 özel sayfa & zarif tipografi hiyerarşisi', 'Atölye galerisi ve yayın arşivi tasarımı', 'Vercel üzerinde canlı yayında'],
      en: ['6 custom pages with refined editorial typography', 'Craft workshop gallery & publication archive', 'Deployed live on Vercel'],
    },
    tech: ['Bootstrap 5', 'HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    githubUrl: 'https://github.com/aliyekucukcirik/ileriCssFinalProjects',
    liveUrl: 'https://portfolyo-sitesi-ten.vercel.app',
    accent: 'from-indigo-400/20 to-sky-500/20',
  },
  {
    id: 'lexiexam',
    category: 'mobile',
    badge: { tr: 'REST API & Mobil', en: 'REST API & Mobile' },
    title: {
      tr: 'LexiExam — Akıllı Kelime Öğrenme',
      en: 'LexiExam — Smart Vocabulary App',
    },
    description: {
      tr: 'YDT, YÖKDİL ve YDS adayları için Flutter ile geliştirilen; Free Dictionary & Datamuse API entegrasyonlu, 3D çevirmeli kart ve sesli çalışma stüdyosu sunan mobil uygulama.',
      en: 'Flutter exam-prep vocabulary app for YDT/YÖKDİL/YDS featuring Free Dictionary & Datamuse REST API integration, 3D flip flashcards, and an audio study studio.',
    },
    highlights: {
      tr: ['Free Dictionary & Datamuse REST API', '3D çevirmeli kartlar & eş/zıt anlam matrisi', 'TTS sesli telaffuz & çevrimdışı destek'],
      en: ['Free Dictionary & Datamuse REST APIs', '3D flip flashcards & synonym/antonym matrix', 'TTS audio studio with offline fallback'],
    },
    tech: ['Flutter', 'Dart', 'REST API', 'Provider', 'TTS / Audio'],
    githubUrl: 'https://github.com/aliyekucukcirik/kelimeOgrenme',
    accent: 'from-sky-400/20 to-violet-500/20',
  },
  {
    id: 'mama-bagisi',
    category: 'web',
    badge: { tr: 'React + Flutter', en: 'React + Flutter' },
    title: {
      tr: 'Yemek Paylaşımı & Mama Bağışı Platformu',
      en: 'Food Sharing & Pet Donation Platform',
    },
    description: {
      tr: 'Hem web (React 19 + React Router + Bootstrap 5) hem mobil (Flutter) için geliştirilen; harita, topluluk, kurumsal ve admin yönetim panelleri içeren sosyal sorumluluk platformu.',
      en: 'Cross-platform social impact app (React 19 web + Flutter mobile) featuring interactive maps, pet food donation flows, community pages, and admin/corporate panels.',
    },
    highlights: {
      tr: ['16+ ekranlı React Router web mimarisi', 'Kurumsal panel, admin panel & harita akışı', 'Eşlik eden Flutter mobil uygulaması'],
      en: ['16+ views with React Router web architecture', 'Corporate, admin & interactive map workflows', 'Companion Flutter mobile app'],
    },
    tech: ['React 19', 'React Router', 'Bootstrap 5', 'Flutter', 'UI/UX'],
    accent: 'from-teal-400/20 to-emerald-500/20',
  },
  {
    id: 'mirmir-labirent',
    category: 'mobile',
    badge: { tr: 'Algoritmik Mobil Oyun', en: 'Algorithmic Mobile Game' },
    title: {
      tr: 'Mırmır Labirent — 40 Seviyeli Oyun',
      en: 'Mırmır Maze — 40-Level Flutter Game',
    },
    description: {
      tr: 'Flutter ile geliştirilen; 4 temalı dünya, garantili çözülebilir DFS/BFS algoritmik labirent üretici, SHA-256 kullanıcı girişi ve ses efektleri içeren mobil oyun.',
      en: '40-level Flutter mobile game across 4 themed worlds featuring guaranteed-solvable DFS/BFS procedural maze generation, SHA-256 local auth, and custom sound effects.',
    },
    highlights: {
      tr: ['DFS / BFS algoritmik labirent üretimi', '4 temalı dünya & 40 artan zorluk seviyesi', 'SHA-256 güvenli giriş & özel ses motoru'],
      en: ['Procedural DFS/BFS maze generation', '4 themed worlds & 40 progressive levels', 'SHA-256 local auth & sound effects'],
    },
    tech: ['Flutter', 'Dart', 'DFS / BFS', 'SHA-256', 'Audio'],
    accent: 'from-purple-500/20 to-pink-500/20',
  },
]
