import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "nav": {
        "home": "Home",
        "about": "About Me",
        "projects": "Projects",
        "skills": "Skills",
        "certificates": "Certificates",
        "contact": "Contact",
        "journal": "Journal"
      },
      "hero": {
        "greeting": "Hello, I am",
        "name": "Rizky Al Farid Hafizh.",
        "role": "A Software Engineer",
        "description": "Building modern web applications and crafting engaging digital experiences.",
        "cta": "Contact me"
      },
      "about": {
        "title": "About Me",
        "behind": "Behind The",
        "design": "Design",
        "quote": "\"Navigating the digital landscape with mid-century principles & modern tech.\"",
        "career": "Career Path",
        "marquee": {
          "history": "History",
          "experience": "Experience",
          "background": "Background"
        },
        "content1": "I am a passionate Software Engineer dedicated to building modern web and mobile applications. With expertise spanning from JavaScript to C++ and Flutter, I believe technology should be used to create intuitive and meaningful digital experiences.",
        "content2": "My journey ranges from crafting scalable backend systems to integrating Machine Learning models into mobile apps. I focus on writing clean, maintainable code, solving complex algorithmic problems, and delivering high-performance applications with user-focused development at the core.",
        "more": "More about me"
      },
      "experience": {
        "title": "Education & Experience",
        "jobs": [
          { "role": "Informatics Engineering", "company": "Universitas Komputer Indonesia (UNIKOM)", "period": "2023 - Present", "description": "Currently pursuing bachelor's degree. Passionate about software engineering with a strong interest in Web Development and UI/UX Design." },
          { "role": "Member", "company": "Google Developer Student Club ITB", "period": "Sep 2023 - Sep 2024", "description": "Designed and implemented responsive web applications using HTML, CSS, JavaScript, and React.js. Collaborated in team-based projects and applied mobile-first design principles." },
          { "role": "Frontend Developer (Remote)", "company": "Bandung Coders Community", "period": "2023", "description": "Developed modern web applications using React and Next.js" },
          { "role": "Computer Technician (Internship)", "company": "CV. Mekar Utama", "period": "Mar 2022 - Jun 2022", "description": "Experienced in assembling hardware, troubleshooting OS (Windows/Linux), and providing technical support for network and software issues." }
        ]
      },
      "projects": {
        "title": "Selected Projects",
        "subtitle": "A selection of things I have designed and built.",
        "viewAll": "All projects",
        "list": [
          {
            "title": "Mobile Redesign - Portfolio",
            "description": "A fully responsive mobile redesign of this personal portfolio, featuring a brutalist bento grid, immersive typography, and neon cyber aesthetics.",
            "tags": ["React", "TailwindCSS", "Framer Motion"],
            "image": "/images/projects/mobile-portfolio.jpg",
            "category": "web"
          },
          {
            "title": "Piano Teacher Portfolio",
            "description": "An elegant and modern personal branding website design for a private piano teacher. Built on the concept of 'Elegant Classical Piano meets Modern Minimalism' with warm ivory and charcoal palettes, highlighting professional music education.",
            "tags": ["UI/UX Design", "Figma", "Branding"],
            "image": "/images/projects/piano-teacher.jpg",
            "category": "design"
          },
          {
            "title": "Portfolio UI Design",
            "description": "Professional portfolio UI design to build digital identity as a Frontend Developer & UI/UX Designer.",
            "tags": ["Figma"],
            "image": "/images/projects/portofolioui.png",
            "category": "design"
          },
          {
            "title": "Social Awareness Website",
            "description": "Social campaign website raising awareness about humanitarian issues in Papua.",
            "tags": ["HTML", "CSS", "Javascript", "Webpack"],
            "image": "/images/projects/papua.png",
            "category": "web"
          },
          {
            "title": "City Blog Web App",
            "description": "Interactive blog showcasing the culture and charm of Bandung city.",
            "tags": ["ReactJS"],
            "image": "/images/projects/bandungcity.png",
            "category": "web",
            "featured": true
          },
          {
            "title": "Bookshelf API Service",
            "description": "RESTful API for book collection management, complete with docs and deployment-ready.",
            "tags": ["Postman", "NodeJS", "Google Cloud"],
            "image": "/images/projects/bookshelf.png",
            "category": "backend"
          },
          {
            "title": "Cari Anagram - Word Finder",
            "description": "A web app that generates every permutation of a word and checks each one against the Indonesian dictionary, showing the valid anagrams with their full definitions. Built as an Algorithm Strategy Analysis course project, with light and dark mode.",
            "tags": ["HTML", "CSS", "Javascript", "Algorithm"],
            "image": "/images/projects/anagram.png",
            "category": "web"
          },
          {
            "title": "Cari Anagram UI Design",
            "description": "Interface design and presentation mockup for the Cari Anagram app, covering responsive mobile and desktop layouts in both light and dark themes.",
            "tags": ["UI/UX Design", "Figma"],
            "image": "/images/projects/anagramui.png",
            "category": "design"
          },
          {
            "title": "Rizuki News Portal",
            "description": "A news portal web app with keyword search, breadcrumb navigation and sections for fact-checking, sports and business, laid out around a featured in-depth story.",
            "tags": ["HTML", "CSS", "Javascript"],
            "image": "/images/projects/news.png",
            "category": "web"
          },
          {
            "title": "Personal Portfolio Website",
            "description": "The first iteration of my personal portfolio: a dark, constellation-themed landing page with a bilingual interface, light and dark toggle, and sections for projects, skills and certificates.",
            "tags": ["ReactJS", "TailwindCSS", "Vite"],
            "image": "/images/projects/portoflio.png",
            "category": "web"
          },
          {
            "title": "Suwit Jawa Game",
            "description": "A browser version of the Javanese hand game of elephant, human and ant, played against a computer opponent with randomised moves and live scoring.",
            "tags": ["HTML", "CSS", "Javascript"],
            "image": "/images/projects/suwitjawa.png",
            "category": "web"
          },
          {
            "title": "Todolist App",
            "description": "A task manager with priority levels, completion state, delete and archive actions, keeping active tasks and the archive in separate lists.",
            "tags": ["HTML", "CSS", "Javascript"],
            "image": "/images/projects/todolist.png",
            "category": "web"
          }
        ]
      },
      "contact": {
        "title": "Let's work together",
        "desc": "Have a project in mind, or just want to say hi? Send me a message and I'll get back to you shortly.",
        "email": "Email me",
        "location": "Location",
        "name": "Name",
        "message": "Message",
        "send": "Send Message"
      },
      "skills": {
        "title": "Core Skills",
        "subtitle": "The instruments, languages, and frameworks used to construct digital experiences.",
        "categories": [
          {
            "name": "Frontend Development",
            "items": ["React.js", "Next.js", "Vite", "HTML5", "CSS3", "JavaScript", "Tailwind CSS"]
          },
          {
            "name": "Backend Development",
            "items": ["Node.js", "Express.js", "MySQL", "MongoDB", "Firebase", "REST APIs"]
          },
          {
            "name": "Mobile Development",
            "items": ["Android Studio", "Dart", "Flutter"]
          },
          {
            "name": "Tools & Technologies",
            "items": ["Git", "GitHub", "Figma", "VS Code", "Webpack", "Vercel"]
          }
        ]
      },
      "certificates": {
        "title": "Certificates & Achievements",
        "subtitle": "Official Documents & Honors",
        "list": [
          { "title": "Software Engineer", "date": "August 2026", "issuer": "HackerRank", "image": "/images/certificate/hackerrank-swe.png" },
          { "title": "React Developer Expert", "date": "June 2025", "issuer": "IDCamp 2024 by Indosat Ooredoo Hutchison", "image": "/images/certificate/idcamp-react.png" },
          { "title": "Flutter Developer Expert", "date": "January 2025", "issuer": "IDCamp 2025 by Indosat Ooredoo Hutchison", "image": "/images/certificate/flutter-expert.png" },
          { "title": "Frontend Developer Expert", "date": "January 2024", "issuer": "Dicoding Indonesia", "image": "/images/certificate/dicoding-frontend.png" },
          { "title": "UI/UX Design With Figma", "date": "October 2024", "issuer": "Udemy", "image": "/images/certificate/certificate-figma.jpg" },
          { "title": "Javascript Intermediate (Gold)", "date": "February 2025", "issuer": "Skilvul", "image": "/images/certificate/certificate-gold.jpg" },
          { "title": "Introduction Cyber Security", "date": "April 2023", "issuer": "Cisco Academy", "image": "/images/certificate/certificate-cyber.jpg" },
          { "title": "Belajar Cepat Vue.JS", "date": "June 2023", "issuer": "Codepolitan", "image": "/images/certificate/certificate-vue.jpg" },
          { "title": "Jquery Basic", "date": "June 2023", "issuer": "Codepolitan", "image": "/images/certificate/certificate-jquery.jpg" },
          { "title": "Web Programming Basic", "date": "March 2023", "issuer": "Jabar Digital Academy", "image": "/images/certificate/certificate-pemweb.jpg" }
        ],
        "view": "View Credential"
      },
      "footer": {
        "name": "RIZKY AL FARID HAFIZH",
        "tagline": "Building minimal and modern web experiences.",
        "rights": "© 2026 RIZKY AL FARID HAFIZH. ALL RIGHTS RESERVED.",
        "available": "Available for freelance",
        "lets": "Let's build",
        "thefuture": "the future.",
        "crafting": "Building modern web applications and crafting engaging digital experiences.",
        "localtime": "Local Time (WIB)",
        "location": "Location",
        "copyrighttext": "Copyright"
      },
      "home": {
        "discipline": "Software engineer + UI/UX designer",
        "seeWork": "See the work",
        "heroCaption": "Rizky Al Farid Hafizh — Bandung, Indonesia",
        "manifesto": [
          "Not what",
          "the code says.",
          "What the user",
          "remembers."
        ],
        "manifestoLead": "One person for the whole build — from the first sketch in Figma to the last commit in production.",
        "verbs": [
          "Research",
          "Design",
          "Build",
          "Test",
          "Ship",
          "Iterate"
        ],
        "featured": "Selected work",
        "workIntro": "Web apps, interface design and backend services — the projects I would show first.",
        "filters": {
          "all": "All",
          "web": "Web",
          "design": "Design",
          "backend": "Backend"
        },
        "allProjects": "All projects",
        "featureLabel": "Featured case",
        "featureCredit": "Design and development by Rizky",
        "viewProject": "View the project",
        "stack": "Tools I keep company with",
        "stackIntro": "Languages, frameworks and tools I reach for — some for one project, most for years.",
        "services": "What I do",
        "servicesIntro": "From the interface to the API, each layer is built by the same pair of hands — so nothing gets lost between design and deploy.",
        "allSkills": "All skills",
        "honors": "Certified along the way",
        "honorsIntro": "Courses and exams finished between projects — each one a skill put to work.",
        "experience": "Career so far",
        "experienceIntro": "Campus, community and work — the places that shaped how I build.",
        "fullStory": "Full story",
        "journal": "From the journal",
        "journalIntro": "Notes from outside the editor — community service, field work and the people met along the way.",
        "allEntries": "All entries",
        "contactLabel": "Tell me what you are building",
        "deskProject": "New projects",
        "deskProjectNote": "Freelance, collaborations and full-time roles.",
        "deskBased": "Based in",
        "deskElsewhere": "Elsewhere",
        "deskTime": "Local time"
      },
      "journal": {
        "title": "The Digital Chronicle",
        "subtitle": "A collection of personal stories, thoughts, and memories.",
        "read_more": "Read Story"
      },
      "cursor": { "view": "View", "open": "Open", "close": "Close" },
      "notfound": {
        "title": "Page not found",
        "description": "Whoops! It looks like you've wandered off the grid. The coordinates you provided don't exist in our current dimension.",
        "button": "Return to Base"
      }
    }
  },
  id: {
    translation: {
      "nav": {
        "home": "Beranda",
        "about": "Tentang Saya",
        "projects": "Proyek",
        "skills": "Keahlian",
        "certificates": "Sertifikat",
        "contact": "Kontak",
        "journal": "Jurnal"
      },
      "hero": {
        "greeting": "Halo, saya",
        "name": "Rizky Al Farid Hafizh.",
        "role": "Software Engineer",
        "description": "Membangun aplikasi web modern dan menciptakan pengalaman digital yang menarik.",
        "cta": "Hubungi saya"
      },
      "about": {
        "title": "Tentang Saya",
        "behind": "Di Balik",
        "design": "Desain",
        "quote": "\"Menjelajahi dunia digital dengan prinsip abad pertengahan & teknologi modern.\"",
        "career": "Perjalanan Karir",
        "marquee": {
          "history": "Riwayat",
          "experience": "Pengalaman",
          "background": "Latar Belakang"
        },
        "content1": "Saya adalah seorang Software Engineer yang berdedikasi membangun aplikasi web dan seluler modern. Dengan keahlian yang mencakup JavaScript, C++, hingga Flutter, saya percaya teknologi harus dimanfaatkan untuk menciptakan pengalaman digital yang intuitif dan bermakna.",
        "content2": "Perjalanan saya berkisar dari merancang sistem backend yang skalabel hingga mengintegrasikan model Machine Learning ke dalam aplikasi mobile. Saya berfokus pada penulisan kode yang bersih, memecahkan masalah algoritma yang kompleks, dan memberikan aplikasi berperforma tinggi yang selalu berpusat pada pengguna.",
        "more": "Selengkapnya tentang saya"
      },
      "experience": {
        "title": "Pendidikan & Pengalaman",
        "jobs": [
          { "role": "Teknik Informatika", "company": "Universitas Komputer Indonesia (UNIKOM)", "period": "2023 - Sekarang", "description": "Mahasiswa aktif jenjang S1. Memiliki minat kuat pada rekayasa perangkat lunak, khususnya dalam Pengembangan Web dan Desain UI/UX." },
          { "role": "Anggota", "company": "Google Developer Student Club ITB", "period": "Sep 2023 - Sep 2024", "description": "Merancang dan mengimplementasikan aplikasi web responsif menggunakan HTML, CSS, JavaScript, dan React.js. Berkolaborasi dalam proyek berbasis tim dan menerapkan prinsip desain mobile-first." },
          { "role": "Frontend Developer (Remote)", "company": "Bandung Coders Community", "period": "2023", "description": "Mengembangkan aplikasi web modern menggunakan React dan Next.js" },
          { "role": "Teknisi Komputer (Magang)", "company": "CV. Mekar Utama", "period": "Mar 2022 - Jun 2022", "description": "Berpengalaman merakit perangkat keras, troubleshooting OS (Windows/Linux), dan memberikan dukungan teknis untuk masalah jaringan dan perangkat lunak." }
        ]
      },
      "projects": {
        "title": "Proyek Pilihan",
        "subtitle": "Pilihan karya yang telah saya rancang dan bangun.",
        "viewAll": "Semua proyek",
        "list": [
          {
            "title": "Desain Mobile - Portofolio",
            "description": "Desain ulang versi mobile dari portofolio personal ini, menampilkan antarmuka bento grid brutalist, tipografi imersif, dan estetika siber neon.",
            "tags": ["React", "TailwindCSS", "Framer Motion"],
            "image": "/images/projects/mobile-portfolio.jpg",
            "category": "web"
          },
          {
            "title": "Portofolio Guru Piano",
            "description": "Desain website personal branding elegan dan modern untuk guru les piano privat. Mengusung konsep 'Elegant Classical Piano meets Modern Minimalism' dengan palet ivory dan charcoal yang hangat, menonjolkan profesionalitas pendidikan musik.",
            "tags": ["UI/UX Design", "Figma", "Branding"],
            "image": "/images/projects/piano-teacher.jpg",
            "category": "design"
          },
          {
            "title": "Desain UI Portofolio",
            "description": "Desain UI portofolio profesional untuk membangun identitas digital sebagai Frontend Developer & UI/UX Designer.",
            "tags": ["Figma"],
            "image": "/images/projects/portofolioui.png",
            "category": "design"
          },
          {
            "title": "Website Kesadaran Sosial",
            "description": "Website kampanye sosial untuk meningkatkan kesadaran tentang isu kemanusiaan di Papua.",
            "tags": ["HTML", "CSS", "Javascript", "Webpack"],
            "image": "/images/projects/papua.png",
            "category": "web"
          },
          {
            "title": "Aplikasi Web Blog Kota",
            "description": "Blog interaktif yang menampilkan budaya dan pesona kota Bandung.",
            "tags": ["ReactJS"],
            "image": "/images/projects/bandungcity.png",
            "category": "web",
            "featured": true
          },
          {
            "title": "Layanan API Rak Buku",
            "description": "RESTful API untuk manajemen koleksi buku, lengkap dengan dokumentasi dan siap di-deploy.",
            "tags": ["Postman", "NodeJS", "Google Cloud"],
            "image": "/images/projects/bookshelf.png",
            "category": "backend"
          },
          {
            "title": "Cari Anagram - Pencari Kata",
            "description": "Aplikasi web yang membangkitkan seluruh permutasi sebuah kata lalu mencocokkannya dengan kamus bahasa Indonesia, menampilkan anagram yang valid beserta definisi lengkapnya. Dibuat sebagai proyek mata kuliah Analisis Strategi Algoritma, dengan mode terang dan gelap.",
            "tags": ["HTML", "CSS", "Javascript", "Algoritma"],
            "image": "/images/projects/anagram.png",
            "category": "web"
          },
          {
            "title": "Desain UI Cari Anagram",
            "description": "Desain antarmuka dan mockup presentasi untuk aplikasi Cari Anagram, mencakup tata letak responsif versi mobile dan desktop dalam tema terang maupun gelap.",
            "tags": ["UI/UX Design", "Figma"],
            "image": "/images/projects/anagramui.png",
            "category": "design"
          },
          {
            "title": "Portal Berita Rizuki News",
            "description": "Aplikasi web portal berita dengan pencarian kata kunci, navigasi breadcrumb, serta rubrik periksa fakta, olahraga dan bisnis yang disusun mengelilingi satu berita utama mendalam.",
            "tags": ["HTML", "CSS", "Javascript"],
            "image": "/images/projects/news.png",
            "category": "web"
          },
          {
            "title": "Website Portofolio Personal",
            "description": "Iterasi pertama portofolio personal saya: landing page bertema konstelasi gelap dengan antarmuka dwibahasa, pengalih mode terang dan gelap, serta bagian proyek, skill, dan sertifikat.",
            "tags": ["ReactJS", "TailwindCSS", "Vite"],
            "image": "/images/projects/portoflio.png",
            "category": "web"
          },
          {
            "title": "Game Suwit Jawa",
            "description": "Versi browser dari permainan suwit Jawa gajah, orang, dan semut, dimainkan melawan komputer dengan pilihan acak dan penghitungan skor secara langsung.",
            "tags": ["HTML", "CSS", "Javascript"],
            "image": "/images/projects/suwitjawa.png",
            "category": "web"
          },
          {
            "title": "Aplikasi Todolist",
            "description": "Pengelola tugas dengan tingkat prioritas, status selesai, serta aksi hapus dan arsip, memisahkan daftar tugas aktif dari arsipnya.",
            "tags": ["HTML", "CSS", "Javascript"],
            "image": "/images/projects/todolist.png",
            "category": "web"
          }
        ]
      },
      "contact": {
        "title": "Mari bekerja sama",
        "desc": "Punya ide proyek, atau sekadar ingin menyapa? Kirimkan pesan dan saya akan segera membalasnya.",
        "email": "Kirim Email",
        "location": "Lokasi",
        "name": "Nama",
        "message": "Pesan",
        "send": "Kirim Pesan"
      },
      "skills": {
        "title": "Keahlian Utama",
        "subtitle": "Instrumen, bahasa pemrograman, dan kerangka kerja yang digunakan untuk membangun pengalaman digital.",
        "categories": [
          {
            "name": "Frontend Development",
            "items": ["React.js", "Next.js", "Vite", "HTML5", "CSS3", "JavaScript", "Tailwind CSS"]
          },
          {
            "name": "Backend Development",
            "items": ["Node.js", "Express.js", "MySQL", "MongoDB", "Firebase", "REST APIs"]
          },
          {
            "name": "Mobile Development",
            "items": ["Android Studio", "Dart", "Flutter"]
          },
          {
            "name": "Tools & Technologies",
            "items": ["Git", "GitHub", "Figma", "VS Code", "Webpack", "Vercel"]
          }
        ]
      },
      "certificates": {
        "title": "Sertifikat & Pencapaian",
        "subtitle": "Dokumen Resmi & Penghargaan",
        "list": [
          { "title": "Software Engineer", "date": "Agustus 2026", "issuer": "HackerRank", "image": "/images/certificate/hackerrank-swe.png" },
          { "title": "React Developer Expert", "date": "Juni 2025", "issuer": "IDCamp 2024 by Indosat Ooredoo Hutchison", "image": "/images/certificate/idcamp-react.png" },
          { "title": "Flutter Developer Expert", "date": "Januari 2025", "issuer": "IDCamp 2025 by Indosat Ooredoo Hutchison", "image": "/images/certificate/flutter-expert.png" },
          { "title": "Frontend Developer Expert", "date": "Januari 2024", "issuer": "Dicoding Indonesia", "image": "/images/certificate/dicoding-frontend.png" },
          { "title": "UI/UX Design With Figma", "date": "Oktober 2024", "issuer": "Udemy", "image": "/images/certificate/certificate-figma.jpg" },
          { "title": "Javascript Intermediate (Gold)", "date": "Februari 2025", "issuer": "Skilvul", "image": "/images/certificate/certificate-gold.jpg" },
          { "title": "Introduction Cyber Security", "date": "April 2023", "issuer": "Cisco Academy", "image": "/images/certificate/certificate-cyber.jpg" },
          { "title": "Belajar Cepat Vue.JS", "date": "Juni 2023", "issuer": "Codepolitan", "image": "/images/certificate/certificate-vue.jpg" },
          { "title": "Jquery Basic", "date": "Juni 2023", "issuer": "Codepolitan", "image": "/images/certificate/certificate-jquery.jpg" },
          { "title": "Web Programming Basic", "date": "Maret 2023", "issuer": "Jabar Digital Academy", "image": "/images/certificate/certificate-pemweb.jpg" }
        ],
        "view": "Lihat Kredensial"
      },
      "footer": {
        "name": "RIZKY AL FARID HAFIZH",
        "tagline": "Membangun pengalaman web yang minimalis dan modern.",
        "rights": "© 2026 RIZKY AL FARID HAFIZH. HAK CIPTA DILINDUNGI.",
        "available": "Tersedia untuk freelance",
        "lets": "Mari bangun",
        "thefuture": "masa depan.",
        "crafting": "Membangun aplikasi web modern dan menciptakan pengalaman digital yang menarik.",
        "localtime": "Waktu Lokal (WIB)",
        "location": "Lokasi",
        "copyrighttext": "Hak Cipta"
      },
      "home": {
        "discipline": "Software engineer + desainer UI/UX",
        "seeWork": "Lihat karya",
        "heroCaption": "Rizky Al Farid Hafizh — Bandung, Indonesia",
        "manifesto": [
          "Bukan apa",
          "kata kodenya.",
          "Tapi apa yang",
          "diingat user."
        ],
        "manifestoLead": "Satu orang untuk seluruh prosesnya — dari sketsa pertama di Figma sampai commit terakhir di production.",
        "verbs": [
          "Riset",
          "Desain",
          "Bangun",
          "Uji",
          "Rilis",
          "Iterasi"
        ],
        "featured": "Karya pilihan",
        "workIntro": "Aplikasi web, desain antarmuka, dan layanan backend — proyek yang pertama kali ingin saya tunjukkan.",
        "filters": {
          "all": "Semua",
          "web": "Web",
          "design": "Desain",
          "backend": "Backend"
        },
        "allProjects": "Semua proyek",
        "featureLabel": "Studi kasus pilihan",
        "featureCredit": "Desain dan pengembangan oleh Rizky",
        "viewProject": "Lihat proyeknya",
        "stack": "Teknologi andalan saya",
        "stackIntro": "Bahasa, framework, dan tools yang saya pakai — sebagian untuk satu proyek, kebanyakan sudah bertahun-tahun.",
        "services": "Yang saya kerjakan",
        "servicesIntro": "Dari antarmuka sampai API, setiap lapisan dikerjakan oleh tangan yang sama — jadi tidak ada yang hilang antara desain dan deploy.",
        "allSkills": "Semua keahlian",
        "honors": "Sertifikasi di sepanjang jalan",
        "honorsIntro": "Kursus dan ujian yang diselesaikan di sela proyek — masing-masing jadi keahlian yang benar-benar dipakai.",
        "experience": "Perjalanan karier",
        "experienceIntro": "Kampus, komunitas, dan pekerjaan — tempat-tempat yang membentuk cara saya membangun.",
        "fullStory": "Cerita lengkap",
        "journal": "Dari jurnal",
        "journalIntro": "Catatan di luar editor kode — pengabdian masyarakat, kerja lapangan, dan orang-orang yang ditemui di jalan.",
        "allEntries": "Semua tulisan",
        "contactLabel": "Ceritakan apa yang sedang kamu bangun",
        "deskProject": "Proyek baru",
        "deskProjectNote": "Freelance, kolaborasi, dan posisi full-time.",
        "deskBased": "Berbasis di",
        "deskElsewhere": "Temukan saya di",
        "deskTime": "Waktu lokal"
      },
      "journal": {
        "title": "The Digital Chronicle",
        "subtitle": "Kumpulan cerita, pemikiran, dan kenangan pribadi.",
        "read_more": "Baca Cerita"
      },
      "cursor": { "view": "Lihat", "open": "Buka", "close": "Tutup" },
      "notfound": {
        "title": "Halaman tidak ditemukan",
        "description": "Ups! Sepertinya Anda keluar dari jalur. Koordinat yang Anda tuju tidak tersedia di dimensi ini.",
        "button": "Kembali ke Beranda"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
