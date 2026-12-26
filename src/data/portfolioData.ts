export type Lang = 'tr' | 'en'
export type ProjectCategory = 'all' | 'web' | 'mobile' | '3d-ui'

export interface ProjectItem {
  id: string
  num: string
  category: Exclude<ProjectCategory, 'all'>
  accentColor: string
  badge: { tr: string; en: string }
  title: { tr: string; en: string }
  subtitle: { tr: string; en: string }
  description: { tr: string; en: string }
  highlights: { tr: string[]; en: string[] }
  tech: string[]
  githubUrl?: string
  liveUrl?: string
}

export interface DisciplineCard {
  num: string
  accentColor: string
  title: { tr: string; en: string }
  subtitle: { tr: string; en: string }
  summary: { tr: string; en: string }
  tools: { name: string; role: { tr: string; en: string } }[]
}

export const PROFILE = {
  name: 'Aliye Küçükcırık',
  email: 'aliyekucukcirik@gmail.com',
  github: 'https://github.com/aliyekucukcirik',
  linkedin: 'https://www.linkedin.com/in/aliyekucukcirik/',
  location: { tr: 'Samsun, Türkiye', en: 'Samsun, Turkey' },
}

export const MARQUEE_TOP = [
  'REACT 19',
  'TYPESCRIPT',
  'TAILWIND CSS',
  'BOOTSTRAP 5',
  'FLUTTER',
  'FIGMA UI/UX',
  'THREE.JS',
  'REST API',
  'MS SQL SERVER',
]

export const MARQUEE_BOTTOM = [
  'FRONT-END ARCHITECTURE',
  'RESPONSIVE INTERFACES',
  'MOBILE APPS',
  'WEBRTC & REALTIME',
  'DESIGN TO CODE',
  'CLEAN UI SYSTEMS',
]

export const DISCIPLINES: DisciplineCard[] = [
  {
    num: '01 / 04',
    accentColor: '#22D3EE',
    title: { tr: 'Front-End & 3D Web', en: 'Front-End & 3D Web' },
    subtitle: { tr: 'MODERN ARAYÜZ MİMARİSİ', en: 'MODERN INTERFACE ARCHITECTURE' },
    summary: {
      tr: 'Bileşen tabanlı mimari, tip güvenliği ve akıcı mikro-etkileşimlerle hızlı, ölçeklenebilir ve göze çarpan web deneyimleri geliştiriyorum.',
      en: 'Crafting fast, scalable, and visually distinctive web experiences with component architecture, type safety, and fluid micro-interactions.',
    },
    tools: [
      { name: 'React 19', role: { tr: 'UI Kütüphanesi', en: 'UI Library' } },
      { name: 'TypeScript', role: { tr: 'Tip Güvenliği', en: 'Type Safety' } },
      { name: 'Tailwind CSS', role: { tr: 'Modern Stil', en: 'Utility Styling' } },
      { name: 'Bootstrap 5', role: { tr: 'Responsive Grid', en: 'Responsive Grid' } },
      { name: 'JavaScript ES6+', role: { tr: 'Çekirdek Dil', en: 'Core Language' } },
      { name: 'Three.js / WebGL', role: { tr: '3D Deneyimler', en: '3D Experiences' } },
    ],
  },
  {
    num: '02 / 04',
    accentColor: '#A78BFA',
    title: { tr: 'Mobil Uygulama', en: 'Mobile Development' },
    subtitle: { tr: 'CROSS-PLATFORM FLUTTER', en: 'CROSS-PLATFORM FLUTTER' },
    summary: {
      tr: 'WebRTC canlı görüntülü görüşme, gerçek zamanlı çeviri, API entegrasyonu ve algoritmik oyun mekaniklerini Flutter ile tek kod tabanında üretiyorum.',
      en: 'Building cross-platform Flutter apps featuring WebRTC video meetings, real-time translation, REST APIs, and algorithmic game mechanics.',
    },
    tools: [
      { name: 'Flutter', role: { tr: 'Mobil Çatı', en: 'Mobile Framework' } },
      { name: 'Dart', role: { tr: 'Uygulama Dili', en: 'App Language' } },
      { name: 'WebRTC', role: { tr: 'Canlı Görüşme', en: 'Realtime Video' } },
      { name: 'Provider', role: { tr: 'State Yönetimi', en: 'State Management' } },
      { name: 'STT & TTS', role: { tr: 'Ses & Çeviri', en: 'Speech & Dubbing' } },
      { name: 'Responsive Mobile', role: { tr: 'Çoklu Ekran', en: 'Multi-Device UI' } },
    ],
  },
  {
    num: '03 / 04',
    accentColor: '#FB7185',
    title: { tr: 'UI/UX & Tasarım', en: 'UI/UX & Design Systems' },
    subtitle: { tr: 'FİGMA → TEMİZ KOD', en: 'FIGMA → CLEAN CODE' },
    summary: {
      tr: 'Sadece kod yazmakla kalmıyor; kullanıcı akışlarını Figma’da kurgulayıp tipografi, boşluk ve hiyerarşi hassasiyetiyle birebir koda aktarıyorum.',
      en: 'Bridging design and engineering — crafting user flows in Figma and translating typography, spacing, and hierarchy pixel-accurately into code.',
    },
    tools: [
      { name: 'Figma', role: { tr: 'UI & Prototip', en: 'UI & Prototyping' } },
      { name: 'UX Araştırma', role: { tr: 'Kullanıcı Akışı', en: 'User Flows' } },
      { name: 'Design Systems', role: { tr: 'Bileşen Dili', en: 'Component Systems' } },
      { name: 'Glassmorphism', role: { tr: 'Modern Estetik', en: 'Modern Aesthetics' } },
      { name: 'Responsive UI', role: { tr: 'Mobil Öncelikli', en: 'Mobile-First' } },
      { name: 'Micro-Interactions', role: { tr: 'Hareket Tasarımı', en: 'Motion Craft' } },
    ],
  },
  {
    num: '04 / 04',
    accentColor: '#34D399',
    title: { tr: 'API, Backend & Veri', en: 'API, Backend & Data' },
    subtitle: { tr: 'UÇTAN UCA VERİ AKIŞI', en: 'END-TO-END DATA FLOW' },
    summary: {
      tr: 'Arayüzleri gerçek verilerle beslemek için REST API entegrasyonları, Node.js/Express servisleri, Cloud Firestore ve Microsoft SQL Server ile çalışıyorum.',
      en: 'Connecting interfaces to real data using REST API integrations, Node.js/Express services, Cloud Firestore, and Microsoft SQL Server.',
    },
    tools: [
      { name: 'REST API', role: { tr: 'Veri Entegrasyonu', en: 'Data Integration' } },
      { name: 'MS SQL Server', role: { tr: 'İlişkisel VT', en: 'Relational DB' } },
      { name: 'Node.js / Express', role: { tr: 'API Servisi', en: 'API Server' } },
      { name: 'Firebase / Firestore', role: { tr: 'Gerçek Zamanlı', en: 'Realtime Cloud' } },
      { name: 'SQLite', role: { tr: 'Hafif Veritabanı', en: 'Embedded DB' } },
      { name: 'Git & Vercel', role: { tr: 'Sürüm & Yayın', en: 'Version & Deploy' } },
    ],
  },
]

export const COPY = {
  tr: {
    nav: {
      about: 'Hakkımda',
      skills: 'Uzmanlık',
      projects: 'Projeler',
      experience: 'Yolculuk',
      contact: 'İletişim',
    },
    hero: {
      status: 'YENİ FIRSATLARA AÇIK • JUNIOR FRONT-END / STAJ',
      role: 'Front-End Developer & UI/UX Designer',
      bio: 'Samsun Üniversitesi Ön Yüz Yazılım Geliştirme son sınıf öğrencisiyim. Figma’daki tasarım vizyonunu React, TypeScript, Tailwind CSS, Bootstrap 5 ve Flutter ile yüksek etkileşimli web ve mobil ürünlere dönüştürüyorum.',
      btnProjects: 'Projeleri Keşfet',
      btnCv: 'CV Görüntüle (PDF)',
      btnGithub: 'GitHub',
    },
    about: {
      kicker: '01 · HAKKIMDA',
      subKicker: 'TASARIM & MÜHENDİSLİK KESİŞİMİ',
      headline: 'Sadece çalışan ekranlar değil, akılda kalan dijital deneyimler üretiyorum.',
      body: 'Worksoft Yazılım’daki staj sürecimde gerçek bir kurumsal ürünün Figma UI/UX yenilemesini ve React geliştirmesini üstlendim. Akademik ve bireysel çalışmalarımda ise web arayüzlerini REST API, WebRTC, Cloud Firestore ve Microsoft SQL Server ile uçtan uca çalışan ürünlere dönüştürüyorum.',
      pillars: [
        {
          num: '01',
          title: 'Tasarım → Kod Bütünlüğü',
          desc: 'Figma’da kurguladığım arayüzleri tipografi, boşluk ve hareket hassasiyetiyle birebir koda aktarıyorum.',
        },
        {
          num: '02',
          title: 'Web, Mobil & 3D Çeşitliliği',
          desc: 'React & Bootstrap web platformlarından Flutter mobil uygulamalara ve Three.js 3D sahnelere kadar geniş üretim.',
        },
        {
          num: '03',
          title: 'Gerçek Veri & API Mimarisi',
          desc: 'REST API entegrasyonu, Express/SQLite servisleri, Firebase ve MS SQL ile dinamik, canlı ürünler.',
        },
      ],
    },
    skills: {
      kicker: '02 · UZMANLIK ALANLARI',
      subKicker: 'KATMANLI YETKİNLİK HARİTASI',
      title: 'Kullandığım Teknolojiler & Disiplinler',
    },
    projects: {
      kicker: '03 · SEÇİLİ PROJELER',
      subKicker: 'İNTERAKTİF PROJE ARŞİVİ',
      title: 'Projeler',
      hint: 'Detayları, mimariyi ve canlı bağlantıları görmek için herhangi bir projeye tıkla.',
      filters: {
        all: 'Tümü',
        web: 'Web & Full-Stack',
        mobile: 'Mobil (Flutter)',
        '3d-ui': '3D & UI/UX',
      },
      liveBtn: 'Canlı Demo',
      codeBtn: 'GitHub Kodu',
      privateBadge: 'Özel Repo',
      highlightsLabel: 'ÖNE ÇIKAN MİMARİ & ÖZELLİKLER',
    },
    experience: {
      kicker: '04 · YOLCULUK & DENEYİM',
      subKicker: 'STAJ, EĞİTİM & LİDERLİK',
      title: 'Kariyer & Akademik Adımlar',
      items: [
        {
          num: '01',
          accentColor: '#22D3EE',
          period: 'TEM 2026 – AĞU 2026',
          tag: 'SEKTÖREL STAJ',
          title: 'Front-End Developer Intern',
          org: 'WORKSOFT Yazılım San. Tic. Ltd. Şti.',
          desc: 'Aktif kullanılan Personellerim uygulamasının Figma üzerinde UI/UX yeniden tasarımını hazırladım; onaylanan ekranları React, JavaScript ve Bootstrap 5 ile koda aktardım.',
          chips: ['React', 'Bootstrap 5', 'Figma', 'UI/UX'],
        },
        {
          num: '02',
          accentColor: '#A78BFA',
          period: '2025 – 2027 (SON SINIF)',
          tag: 'ÜNİVERSİTE & TOPLULUK',
          title: 'Ön Yüz Yazılım Geliştirme',
          org: 'Samsun Üniversitesi • Bilişim Teknolojileri Topluluğu',
          desc: 'Bölümün ilk öğrenci topluluğunun kurucu ekibinde ve Yönetim Kurulu’nda yer aldım; teknik gezi organizasyonları, ÜNİDES proje yazımı ve Bilişim Sergisi sunumu gerçekleştirdim.',
          chips: ['Yönetim Kurulu', 'Bilişim Sergisi', 'ÜNİDES'],
        },
        {
          num: '03',
          accentColor: '#FB7185',
          period: '2025 – 2026',
          tag: 'AR-GE & PROTOTİP',
          title: 'ÜNİDESTEK — Mobil Uygulama Projesi',
          org: 'TÜBİTAK 2209-A Proje Başvurusu',
          desc: 'Üniversite öğrencilerine akademik ve sosyal destek sağlamayı hedefleyen mobil uygulamanın problem analizi, UI/UX tasarımı ve prototip süreçlerini ekipçe yürüttük.',
          chips: ['UI/UX Analiz', 'Mobil Prototip', 'Proje Yönetimi'],
        },
      ],
      certsTitle: 'BTK AKADEMİ SERTİFİKALARI',
      certs: [
        'Git ve GitHub',
        'Pardus Arayüz Kullanımı',
        'İletişim ve Network Yönetimi',
        'Etkili İletişim Stratejileri',
      ],
    },
    contact: {
      kicker: '05 · İLETİŞİM',
      headline1: 'Bir sonraki projenizde',
      headline2: 'birlikte değer üretelim.',
      subtitle:
        'Junior Front-End Developer, uzun dönem staj veya yarı zamanlı geliştirici fırsatları için bana doğrudan ulaşabilirsiniz.',
      sendMail: 'E-posta Gönder',
      copied: 'Kopyalandı!',
      cvBtn: 'CV (PDF)',
      footerRight: 'Samsun Üniversitesi • Front-End & UI/UX',
    },
  },
  en: {
    nav: {
      about: 'About',
      skills: 'Expertise',
      projects: 'Projects',
      experience: 'Journey',
      contact: 'Contact',
    },
    hero: {
      status: 'OPEN TO WORK • JUNIOR FRONT-END / INTERNSHIP',
      role: 'Front-End Developer & UI/UX Designer',
      bio: 'Final-year Front-End Software Development student at Samsun University. I translate Figma design vision into high-craft, interactive web and mobile products using React, TypeScript, Tailwind CSS, Bootstrap 5, and Flutter.',
      btnProjects: 'Explore Projects',
      btnCv: 'View Resume (PDF)',
      btnGithub: 'GitHub',
    },
    about: {
      kicker: '01 · ABOUT',
      subKicker: 'WHERE DESIGN MEETS ENGINEERING',
      headline: 'Not just screens that work — digital experiences people remember.',
      body: 'During my internship at Worksoft Software, I redesigned a live HR product in Figma and built production React & Bootstrap 5 components. Across my projects, I pair refined interfaces with REST APIs, WebRTC, Cloud Firestore, and Microsoft SQL Server.',
      pillars: [
        {
          num: '01',
          title: 'Design → Code Fidelity',
          desc: 'Translating Figma layouts into crisp code with obsessive attention to typography, spacing, and motion.',
        },
        {
          num: '02',
          title: 'Web, Mobile & 3D Range',
          desc: 'Shipping across React & Bootstrap web platforms, Flutter mobile apps, and interactive Three.js 3D scenes.',
        },
        {
          num: '03',
          title: 'Real Data & APIs',
          desc: 'Powering dynamic interfaces with REST APIs, Express/SQLite services, Firebase, and MS SQL Server.',
        },
      ],
    },
    skills: {
      kicker: '02 · EXPERTISE',
      subKicker: 'LAYERED CAPABILITY STACK',
      title: 'Technologies & Disciplines',
    },
    projects: {
      kicker: '03 · SELECTED WORK',
      subKicker: 'INTERACTIVE PROJECT ARCHIVE',
      title: 'Projects',
      hint: 'Click any row to expand architecture details, tech stack, and live links.',
      filters: {
        all: 'All',
        web: 'Web & Full-Stack',
        mobile: 'Mobile (Flutter)',
        '3d-ui': '3D & UI/UX',
      },
      liveBtn: 'Live Demo',
      codeBtn: 'GitHub Code',
      privateBadge: 'Private Repo',
      highlightsLabel: 'KEY ARCHITECTURE & HIGHLIGHTS',
    },
    experience: {
      kicker: '04 · JOURNEY',
      subKicker: 'INTERNSHIP, EDUCATION & LEADERSHIP',
      title: 'Experience & Milestones',
      items: [
        {
          num: '01',
          accentColor: '#22D3EE',
          period: 'JUL 2026 – AUG 2026',
          tag: 'INTERNSHIP',
          title: 'Front-End Developer Intern',
          org: 'WORKSOFT Yazılım San. Tic. Ltd. Şti.',
          desc: 'Redesigned the active Personellerim HR web app in Figma and implemented approved responsive screens using React, JavaScript, and Bootstrap 5.',
          chips: ['React', 'Bootstrap 5', 'Figma', 'UI/UX'],
        },
        {
          num: '02',
          accentColor: '#A78BFA',
          period: '2025 – 2027 (FINAL YEAR)',
          tag: 'EDUCATION & COMMUNITY',
          title: 'Front-End Software Development',
          org: 'Samsun University • IT Student Society',
          desc: 'Founding Board Member of the department’s first tech society; organized industry visits, contributed to ÜNİDES proposals, and exhibited at the University Tech Fair.',
          chips: ['Board Member', 'Tech Exhibition', 'ÜNİDES'],
        },
        {
          num: '03',
          accentColor: '#FB7185',
          period: '2025 – 2026',
          tag: 'R&D PROTOTYPE',
          title: 'ÜNİDESTEK — Student Support App',
          org: 'TÜBİTAK 2209-A Submission',
          desc: 'Led problem research, UI/UX design, and prototyping for a university student support mobile application.',
          chips: ['UI/UX Research', 'Mobile Prototype', 'Planning'],
        },
      ],
      certsTitle: 'BTK ACADEMY CERTIFICATES',
      certs: [
        'Git & GitHub',
        'Pardus Interface Usage',
        'Communication & Network Management',
        'Effective Communication Strategies',
      ],
    },
    contact: {
      kicker: '05 · CONTACT',
      headline1: "Let's build something",
      headline2: 'memorable together.',
      subtitle:
        'Available for Junior Front-End Developer, long-term internship, or part-time developer roles. Reach out directly.',
      sendMail: 'Send Email',
      copied: 'Copied!',
      cvBtn: 'Resume (PDF)',
      footerRight: 'Samsun University • Front-End & UI/UX',
    },
  },
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kodatlas',
    num: '01',
    category: 'web',
    accentColor: '#22D3EE',
    badge: { tr: 'FULL-STACK + MOBİL', en: 'FULL-STACK + MOBILE' },
    title: { tr: 'KodAtlas', en: 'KodAtlas' },
    subtitle: { tr: 'Yazılım Eğitim Platformu', en: 'Software Learning Platform' },
    description: {
      tr: 'React 19, TypeScript ve Tailwind CSS web arayüzünü; Express + SQLite REST API backend’i ve Flutter mobil uygulamasıyla birleştiren kapsamlı eğitim platformu.',
      en: 'Comprehensive learning platform uniting a React 19, TypeScript & Tailwind CSS web app with an Express/SQLite REST API and companion Flutter mobile app.',
    },
    highlights: {
      tr: [
        '9 kategoride 69 yazılım kavramı ve 10 canlı görsel simülasyon',
        'Tarayıcı içi canlı JavaScript çalıştırıcı ve etkileşimli SVG kavram grafiği',
        'Sunucu taraflı quiz doğrulama, Ctrl+K anlık arama ve tam CRUD mimarisi',
      ],
      en: [
        '69 software engineering concepts across 9 categories & 10 live simulations',
        'In-browser live JavaScript runner & interactive SVG concept relationship graph',
        'Server-side quiz validation, Ctrl+K live search, and full CRUD architecture',
      ],
    },
    tech: ['React 19', 'TypeScript', 'Tailwind CSS', 'Node.js / Express', 'SQLite', 'Flutter'],
    githubUrl: 'https://github.com/aliyekucukcirik/KodAtlas-Yazilim-Egitim-Platformu',
  },
  {
    id: 'lingomeet',
    num: '02',
    category: 'mobile',
    accentColor: '#A78BFA',
    badge: { tr: 'WEBRTC & CANLI ÇEVİRİ', en: 'WEBRTC & LIVE TRANSLATION' },
    title: { tr: 'LingoMeet', en: 'LingoMeet' },
    subtitle: { tr: 'Canlı Çevirili Görüntülü Toplantı', en: 'Live-Translated Video Meetings' },
    description: {
      tr: 'Flutter, WebRTC ve Cloud Firestore ile geliştirilen, 9 dilde gerçek zamanlı altyazı ve seslendirme (TTS/STT) sunan çok katılımcılı görüntülü toplantı uygulaması.',
      en: 'Multi-participant WebRTC video conferencing app built with Flutter & Cloud Firestore featuring real-time subtitles and voice dubbing across 9 languages.',
    },
    highlights: {
      tr: [
        '5 katılımcıya kadar WebRTC mesh görüntülü ve sesli görüşme odaları',
        '9 dilde anlık konuşma tanıma, çeviri, canlı altyazı ve sesli dublaj',
        'Ekran paylaşımı, çevirili anlık sohbet ve toplantı yöneticisi kontrolleri',
      ],
      en: [
        'WebRTC mesh video/audio rooms supporting up to 5 concurrent participants',
        'Real-time speech recognition, live subtitles, and optional dubbing in 9 languages',
        'Screen sharing, translated live chat, and host moderation controls',
      ],
    },
    tech: ['Flutter', 'Dart', 'WebRTC', 'Cloud Firestore', 'Speech-to-Text', 'TTS'],
    githubUrl: 'https://github.com/aliyekucukcirik/lingomeet',
  },
  {
    id: 'yarim-kalan-yarinlar',
    num: '03',
    category: '3d-ui',
    accentColor: '#FB7185',
    badge: { tr: 'CANLI 3D WEBGL', en: 'LIVE 3D WEBGL' },
    title: { tr: 'Yarım Kalan Yarınlar', en: 'Unfinished Tomorrows' },
    subtitle: { tr: '3D Farkındalık & Anma Deneyimi', en: '3D Awareness & Memorial Experience' },
    description: {
      tr: 'Three.js WebGL partikül sistemi, glassmorphism arayüz ve ambiyans sesleriyle geliştirilen interaktif 3D farkındalık ve anma web deneyimi.',
      en: 'Interactive 3D awareness and memorial web experience built with a Three.js WebGL morphing particle system, glassmorphism UI, and ambient audio.',
    },
    highlights: {
      tr: [
        '5 farklı 3D sembolik form arasında akıcı geçiş yapan partikül motoru',
        'HTML5 Canvas ile dinamik üretilen ışıltılı sprite dokuları ve Web Audio ambiyansı',
        'Gökyüzüne Bırakılan Notlar etkileşimli duvarı ve Vercel canlı yayını',
      ],
      en: [
        'Smooth morphing 3D particle engine across 5 selectable symbolic forms',
        'Dynamically generated HTML5 Canvas glow sprites & Web Audio ambient sound',
        'Interactive tribute notes wall deployed live on Vercel',
      ],
    },
    tech: ['Three.js', 'WebGL', 'Tailwind CSS', 'JavaScript', 'Glassmorphism'],
    githubUrl: 'https://github.com/aliyekucukcirik/yarim-kalan-yarinlar-3d',
    liveUrl: 'https://yarim-kalan-yarinlar-3d.vercel.app/',
  },
  {
    id: 'ferhatspor',
    num: '04',
    category: 'web',
    accentColor: '#34D399',
    badge: { tr: 'BİLİŞİM SERGİSİ', en: 'TECH EXHIBITION' },
    title: { tr: 'Ferhat Spor', en: 'Ferhat Spor' },
    subtitle: { tr: 'Futbol Analiz & Veri Platformu', en: 'Football Analytics Portal' },
    description: {
      tr: 'Samsun Üniversitesi Bilişim Sergisi’nde sunulan; Bootstrap 5, modern CSS ve özel JavaScript grafik/UI bileşenleriyle geliştirilmiş çok sayfalı spor analiz platformu.',
      en: 'Multi-page football analytics, match archive, and store platform exhibited at Samsun University Tech Fair, built with Bootstrap 5 and custom JS plugins.',
    },
    highlights: {
      tr: [
        'Maç arşivi, mağaza, giriş/kayıt ve kullanıcı hesap sayfalarıyla tam portal',
        'Özel JavaScript grafik eklentisi, taktik imleç ve etkileşimli UI bileşenleri',
        'Bootstrap 5.3 ile tüm ekran boyutlarına uyumlu responsive mimari',
      ],
      en: [
        'Full multi-page portal covering match archives, store, auth, and user profiles',
        'Custom JavaScript chart plugins, tactical crosshair cursor & interactive components',
        'Fully responsive Bootstrap 5.3 architecture',
      ],
    },
    tech: ['Bootstrap 5', 'HTML5', 'CSS3', 'JavaScript', 'UI/UX'],
    githubUrl: 'https://github.com/aliyekucukcirik/ferhatSpor1',
  },
  {
    id: 'akademisyen-portfoyu',
    num: '05',
    category: '3d-ui',
    accentColor: '#22D3EE',
    badge: { tr: 'CANLI VERCEL', en: 'LIVE ON VERCEL' },
    title: { tr: 'Akademisyen Portföyü', en: 'Academic Portfolio' },
    subtitle: { tr: 'Çok Sayfalı Kişisel & Atölye Sitesi', en: 'Editorial Academic & Craft Site' },
    description: {
      tr: 'Dr. Öğr. Üyesi Pelin Durmuş Hocaoğlu için akademik yayınlar, deri atölyesi vitrini ve köşe yazılarını bir araya getiren 6 sayfalık responsive portföy.',
      en: '6-page responsive web portfolio showcasing academic publications, a leather craft workshop showcase, and newspaper columns.',
    },
    highlights: {
      tr: [
        'Cormorant Garamond & Plus Jakarta Sans ile zarif editoryal tipografi',
        'Akademik geçmiş, yayınlar, deri atölyesi galerisi ve köşe yazıları sayfaları',
        'Vercel üzerinde canlı olarak erişilebilir production sürümü',
      ],
      en: [
        'Refined editorial typography pairing Cormorant Garamond & Plus Jakarta Sans',
        'Dedicated views for academic history, publications, craft gallery, and columns',
        'Live production deployment on Vercel',
      ],
    },
    tech: ['Bootstrap 5', 'HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    githubUrl: 'https://github.com/aliyekucukcirik/ileriCssFinalProjects',
    liveUrl: 'https://portfolyo-sitesi-ten.vercel.app',
  },
  {
    id: 'lexiexam',
    num: '06',
    category: 'mobile',
    accentColor: '#A78BFA',
    badge: { tr: 'REST API & FLUTTER', en: 'REST API & FLUTTER' },
    title: { tr: 'LexiExam', en: 'LexiExam' },
    subtitle: { tr: 'YDT / YÖKDİL / YDS Kelime Uygulaması', en: 'Smart Exam Vocabulary App' },
    description: {
      tr: 'Free Dictionary ve Datamuse REST API entegrasyonu, 3D çevirmeli kartlar, eş/zıt anlam matrisi ve sesli çalışma stüdyosu içeren mobil sınav hazırlık uygulaması.',
      en: 'Flutter exam-prep vocabulary app featuring Free Dictionary & Datamuse REST API integration, 3D flip flashcards, and a rhythmic audio study studio.',
    },
    highlights: {
      tr: [
        'Free Dictionary & Datamuse REST API entegrasyonu + çevrimdışı veri yedeği',
        '3D çevirmeli kelime kartları, cloze test ve eş/zıt anlam eşleştirme oyunu',
        'Flutter TTS ve AudioPlayers ile sesli telaffuz & ritmik tekrar stüdyosu',
      ],
      en: [
        'Free Dictionary & Datamuse REST API integration with offline dataset fallback',
        '3D flip flashcards, cloze tests, and synonym/antonym matching games',
        'Flutter TTS & AudioPlayers voice pronunciation study studio',
      ],
    },
    tech: ['Flutter', 'Dart', 'REST API', 'Provider', 'TTS / Audio'],
    githubUrl: 'https://github.com/aliyekucukcirik/kelimeOgrenme',
  },
  {
    id: 'mama-bagisi',
    num: '07',
    category: 'web',
    accentColor: '#34D399',
    badge: { tr: 'REACT + FLUTTER', en: 'REACT + FLUTTER' },
    title: { tr: 'Mama Bağışı & Paylaşım', en: 'Food & Pet Donation' },
    subtitle: { tr: 'Sosyal Sorumluluk Topluluk Platformu', en: 'Community Impact Platform' },
    description: {
      tr: 'Hem web (React 19 + React Router + Bootstrap 5) hem mobil (Flutter) için geliştirilen; interaktif harita, topluluk, kurumsal ve admin panelleri içeren platform.',
      en: 'Cross-platform social impact app (React 19 web + Flutter mobile) with interactive maps, donation flows, community views, and admin/corporate dashboards.',
    },
    highlights: {
      tr: [
        '16+ sayfalı React Router mimarisi (Harita, Topluluk, Kurumsal & Admin Panel)',
        'Yemek paylaşımı ve sokak hayvanları için mama bağışı akışları',
        'Aynı ürünün Flutter ile geliştirilmiş eşlik eden mobil uygulaması',
      ],
      en: [
        '16+ screens with React Router (Map, Community, Corporate & Admin Panels)',
        'Dedicated food-sharing and pet food donation workflows',
        'Companion cross-platform Flutter mobile application',
      ],
    },
    tech: ['React 19', 'React Router', 'Bootstrap 5', 'Flutter', 'UI/UX'],
  },
  {
    id: 'mirmir-labirent',
    num: '08',
    category: 'mobile',
    accentColor: '#FB7185',
    badge: { tr: 'ALGORİTMİK OYUN', en: 'ALGORITHMIC GAME' },
    title: { tr: 'Mırmır Labirent', en: 'Mırmır Maze' },
    subtitle: { tr: '40 Seviyeli Flutter Mobil Oyun', en: '40-Level Flutter Mobile Game' },
    description: {
      tr: '4 temalı dünya, garantili çözülebilir DFS/BFS algoritmik labirent üretici, SHA-256 güvenli yerel kullanıcı girişi ve özel ses efektleri içeren mobil oyun.',
      en: '40-level Flutter mobile game across 4 themed worlds featuring guaranteed-solvable DFS/BFS procedural maze generation, SHA-256 auth, and custom audio.',
    },
    highlights: {
      tr: [
        'Her seviyede garantili çözülebilir DFS/BFS algoritmik labirent üretimi',
        'Salted SHA-256 ile yerel kullanıcı hesap yönetimi ve ilerleme kaydı',
        '4 farklı temalı dünya, animasyonlu karakter ve özel WAV ses efektleri',
      ],
      en: [
        'Guaranteed-solvable DFS/BFS procedural maze generation across 40 levels',
        'Salted SHA-256 local authentication and persistent progress tracking',
        '4 themed worlds, animated character, and custom WAV sound effects',
      ],
    },
    tech: ['Flutter', 'Dart', 'DFS / BFS', 'SHA-256', 'Audio'],
  },
]
