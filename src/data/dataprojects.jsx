// src/data/dataprojects.jsx
//
// Cara pakai:
// - featured: true  → proyek tampil di section Projects (pilih 4 proyek terbaik saja).
// - name            → judul singkat yang tampil di kartu.
// - category        → keterangan kecil di bawah judul.
// - year            → tahun proyek, contoh '2025'. Kosongkan ('') untuk menyembunyikan.
// - imagePosition   → titik fokus gambar saat dipotong persegi, contoh '70% 50%'.
// - title/description tidak tampil di kartu, tetap disimpan sebagai arsip.

const projectsData = [
  {
    id: 1,
    title: 'Membuat Aplikasi Fitroutine Ai',
    name: 'FitRoutine AI',
    category: 'Aplikasi, AI',
    year: '',
    featured: false,
    imagePosition: '50% 0%',
    description: 'FitRoutine AI adalah proyek aplikasi berbasis AI yang membantu pengguna menyusun dan menyesuaikan rutinitas olahraga sesuai kebutuhan dan kebiasaan mereka.',
    imageUrl: '/images/FitroutineAI.jpg',
    linkUrl: 'https://github.com/raffiakbar05/fitroutine-.git'
  },
  {
    id: 2,
    title: 'Membuat Aplikasi Website Jajanan Delta',
    name: 'Jajanan Delta',
    category: 'Website, Frontend',
    year: '',
    featured: true,
    imagePosition: '96% 50%',
    description: 'Project Jajanan Delta merupakan website yang dirancang untuk mengenalkan dan mempromosikan jajanan lokal khas Sidoarjo melalui tampilan yang menarik dan ramah pengguna.',
    imageUrl: '/images/JajananDelta.jpg',
    linkUrl: 'https://github.com/raffiakbar05/jajanan-delta.git'
  },
  {
    id: 3,
    title: 'Membuat Aplikasi Split Bill',
    name: 'CekelanAI',
    category: 'Website, AI Split Bill',
    year: '',
    featured: true,
    imagePosition: '50% 50%',
    description: 'Membuat Aplikasi Split Bill Ai adalah website yang menjelaskan tahapan pembuatan aplikasi untuk membantu pengguna membagi tagihan secara otomatis, cepat, dan tanpa kesalahan.',
    imageUrl: '/images/cekelanAI.jpg',
    linkUrl: 'https://github.com/shn3vnn/project-ai.git'
  },
  {
    id: 4,
    title: 'Pembuatan Website Company Profile',
    name: 'Company Profile',
    category: 'UI/UX Design, Website',
    year: '',
    featured: true,
    imagePosition: '50% 30%',
    description: 'Di kelas Hipster diberikan project berkelompok, dengan membuat sebuah tampilan website. Langkah awal tugas tersebut harus melalui brainstorming dan membuat wireframing. Jadi kita benar-benar dilatih membuat sebuah riset dari nol sampai kita membuat websitenya',
    imageUrl: '/images/company-profiletukang.jpg',
    linkUrl: 'https://www.figma.com/design/vIGoSouUaeWlz2U42AbQrQ/company-profile?node-id=0-1&t=utivyNtfF7rSYYDi-1'
  },
  {
    id: 5,
    title: 'Desain Mobile Figma',
    name: 'Desain Mobile App',
    category: 'UI/UX Design, Mobile App',
    year: '',
    featured: false,
    imagePosition: '50% 30%',
    description: 'Di kelas Digital Talent Program di Hipster saya dapat project sederhana yaitu membuat desain aplikasi mobile yang responsif menggunakan figma.',
    imageUrl: '/images/mobile-app.jpg',
    linkUrl: 'https://www.figma.com/design/AwFc1ZGgz81U13GxQJnuDC/Hipster?node-id=0-1&t=YEYVyEmc7VeAcUmm-1'
  },
  {
    id: 6,
    title: 'Website Donasi Sosial',
    name: 'Donasi Sosial',
    category: 'Frontend, Website',
    year: '',
    featured: false,
    imagePosition: '50% 40%',
    description: 'Merancang tampilan website yang ramah pengguna untuk platform donasi online, memastikan proses donasi yang mudah dan transparan bagi para donatur. Di project ini saya sebagai frontend dan membuat tampilan websitenya, disini saya menggunakan HTML & CSS.',
    imageUrl: '/images/landing page.jpg',
    linkUrl: 'https://github.com/raffiakbar05/website-donasi-sosial_frontend.git'
  },
  {
    id: 7,
    title: 'Website Kumon Pondok Mutiara',
    name: 'Kumon Pondok Mutiara',
    category: 'UI/UX Design, Website LMS',
    year: '',
    featured: true,
    imagePosition: '40% 20%',
    description: 'Di project Digital Talent Program dan terbagi kelompok dengan setiap kelompok terdiri dari berbagai DTP lainnya agar bisa berkolaborasi dan juga bekerja sama. Saya di project ini adalah sebagai Hipster atau dessain website UI/UX nya',
    imageUrl: '/images/foto_website-kumon.jpg',
    linkUrl: 'https://www.figma.com/design/DBhtvCI9TrEiw5dqN51GmR/project-kumon--lms-?node-id=101-198&t=rKbBufsqlbCGyZ4Q-1'
  },
];

export default projectsData;