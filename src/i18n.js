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
            "title": "TOEFL Prediction Test",
            "description": "A self-built TOEFL practice platform covering all three sections: 50 listening questions with audio, 40 structure questions and 50 reading questions. It handles timing, autosave, scoring and answer explanations, and each section keeps its own progress so a test can be taken in parts.",
            "tags": ["React", "Vite", "Javascript"],
            "image": "/images/projects/toefl-prediction.jpg",
            "category": "web",
            "demoUrl": "https://toefl-prediction-test.vercel.app"
          },
          {
            "title": "CatatPintar - AI Study Notes",
            "description": "A collaborative note-taking app for students, built on Next.js with Prisma and NextAuth. I contributed the lecture-material upload pipeline, the automated quiz, flashcard and chatbot generation on top of Gemini, learning statistics, and the PDF export.",
            "tags": ["Next.js", "Prisma", "NextAuth", "Gemini AI"],
            "image": "/images/projects/catatpintar.jpg",
            "category": "web",
            "codeUrl": "https://github.com/riizuki/CatatPintar"
          },
          {
            "title": "The Ledger - Blockchain Demo",
            "description": "An interactive blockchain lab that runs entirely in the browser, in English, Indonesian and Japanese. Seven chapters let you hash text, mine blocks in a Web Worker, corrupt a chain, gossip between peers, sign with real secp256k1 keys, and stage a 51% attack.",
            "tags": ["Javascript", "Vite", "Web Workers", "i18n"],
            "image": "/images/projects/blockchain-demo.jpg",
            "category": "web",
            "demoUrl": "https://riizuki.github.io/blockchain-demo/",
            "codeUrl": "https://github.com/riizuki/blockchain-demo"
          },
          {
            "title": "KKN Lebak Siliwangi 2",
            "description": "A site documenting my university community-service group's work in Kelurahan Lebak Siliwangi, Bandung: reviving the waste bank, sorting waste with the residents, and building a bottle press and leaf shredder for RW 05 and RW 07. Covers the team, work programmes, location and photo gallery, in Indonesian and English.",
            "tags": ["React", "Vite", "Framer Motion"],
            "image": "/images/projects/lebak-siliwangi.jpg",
            "category": "web",
            "demoUrl": "https://lebak-siliwangi2.vercel.app",
            "codeUrl": "https://github.com/riizuki/lebak-siliwangi2"
          },
          {
            "title": "Food Recognizer",
            "description": "An Android app that identifies food from the camera with an on-device TensorFlow Lite model, then estimates its nutrition through Gemini and suggests recipes. Built on an MVP architecture with Firebase authentication, a realtime scan history that works offline, and weather-based menu recommendations.",
            "tags": ["Java", "Android", "TensorFlow Lite", "Firebase"],
            "image": "/images/projects/food-recognizer.jpg",
            "category": "mobile",
            "codeUrl": "https://github.com/riizuki/Food-Recognizer-ML-Android"
          },
          {
            "title": "Warung Ma Edho - Shop Assistant",
            "description": "A Flutter app that runs a small neighbourhood shop end to end: cashier with receipts and QRIS, stock in and out with damaged-goods and consignment tracking, a customer credit ledger with payment reminders, and a daily finance report that exports to PDF. Everything is stored on the device behind a shared PIN, so it keeps working without a connection.",
            "tags": ["Flutter", "Dart", "Material Design"],
            "image": "/images/projects/warung-ma-edho.jpg",
            "category": "mobile",
            "featured": true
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
          "mobile": "Mobile",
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
            "title": "Tes Prediksi TOEFL",
            "description": "Platform latihan TOEFL buatan sendiri yang mencakup ketiga section: 50 soal listening dengan audio, 40 soal structure, dan 50 soal reading. Aplikasinya mengurus timer, simpan otomatis, penilaian, dan pembahasan, serta menyimpan progres tiap section secara terpisah sehingga bisa dikerjakan bergantian.",
            "tags": ["React", "Vite", "Javascript"],
            "image": "/images/projects/toefl-prediction.jpg",
            "category": "web",
            "demoUrl": "https://toefl-prediction-test.vercel.app"
          },
          {
            "title": "CatatPintar - Catatan Belajar AI",
            "description": "Aplikasi catatan kolaboratif untuk mahasiswa, dibangun dengan Next.js, Prisma, dan NextAuth. Saya mengerjakan alur unggah materi kuliah, pembuatan kuis, flashcard, dan chatbot otomatis berbasis Gemini, statistik belajar, serta ekspor PDF.",
            "tags": ["Next.js", "Prisma", "NextAuth", "Gemini AI"],
            "image": "/images/projects/catatpintar.jpg",
            "category": "web",
            "codeUrl": "https://github.com/riizuki/CatatPintar"
          },
          {
            "title": "The Ledger - Demo Blockchain",
            "description": "Laboratorium blockchain interaktif yang berjalan sepenuhnya di peramban, tersedia dalam bahasa Inggris, Indonesia, dan Jepang. Tujuh bab mengajak mencoba hashing, menambang blok lewat Web Worker, merusak rantai, bergosip antar peer, menandatangani dengan kunci secp256k1 asli, sampai menyimulasikan serangan 51%.",
            "tags": ["Javascript", "Vite", "Web Workers", "i18n"],
            "image": "/images/projects/blockchain-demo.jpg",
            "category": "web",
            "demoUrl": "https://riizuki.github.io/blockchain-demo/",
            "codeUrl": "https://github.com/riizuki/blockchain-demo"
          },
          {
            "title": "KKN Lebak Siliwangi 2",
            "description": "Situs yang mendokumentasikan kegiatan kelompok KKN saya di Kelurahan Lebak Siliwangi, Bandung: menghidupkan kembali bank sampah, memilah sampah bersama warga, serta membuat alat press botol dan pencacah daun untuk RW 05 dan RW 07. Memuat struktur tim, program kerja, lokasi, dan galeri foto dalam dua bahasa.",
            "tags": ["React", "Vite", "Framer Motion"],
            "image": "/images/projects/lebak-siliwangi.jpg",
            "category": "web",
            "demoUrl": "https://lebak-siliwangi2.vercel.app",
            "codeUrl": "https://github.com/riizuki/lebak-siliwangi2"
          },
          {
            "title": "Food Recognizer",
            "description": "Aplikasi Android yang mengenali makanan dari kamera memakai model TensorFlow Lite di perangkat, lalu memperkirakan kandungan gizinya lewat Gemini dan menyarankan resep. Dibangun dengan arsitektur MVP, autentikasi Firebase, riwayat scan realtime yang tetap bisa diakses offline, dan rekomendasi menu berdasarkan cuaca.",
            "tags": ["Java", "Android", "TensorFlow Lite", "Firebase"],
            "image": "/images/projects/food-recognizer.jpg",
            "category": "mobile",
            "codeUrl": "https://github.com/riizuki/Food-Recognizer-ML-Android"
          },
          {
            "title": "Warung Ma Edho - Asisten Warung",
            "description": "Aplikasi Flutter yang menjalankan warung kecil dari hulu ke hilir: kasir dengan struk dan QRIS, barang masuk dan keluar lengkap dengan catatan barang rusak dan titipan, buku utang pelanggan beserta pengingat pembayaran, serta laporan keuangan harian yang bisa diekspor ke PDF. Semua data tersimpan di perangkat di balik satu PIN bersama, jadi tetap jalan tanpa koneksi.",
            "tags": ["Flutter", "Dart", "Material Design"],
            "image": "/images/projects/warung-ma-edho.jpg",
            "category": "mobile",
            "featured": true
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
          "mobile": "Mobile",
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
