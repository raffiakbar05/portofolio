// src/data/dataexperience.jsx
//
// Cara pakai:
// - period      → rentang waktu, contoh '2024 – 2025'.
// - role        → peran / jabatan (kolom tengah).
// - org         → tempat / program / proyek (kolom kanan).
// - description → penjelasan singkat, tampil saat baris dibuka.
//
// Urutan tampil mengikuti urutan di file ini. Baris pertama terbuka secara default.
// Tambah pengalaman baru (magang, organisasi, lomba, dll.) dengan menyalin satu blok { ... }.

const experienceData = [
  {
    id: 1,
    period: '2024 – 2025',
    role: 'Peserta Kelas Hipster',
    org: 'Digital Talent Program',
    description:
      'Mengikuti Digital Talent Program saat kelas XI dan memilih kelas Hipster. Dari program ini saya mendalami UI/UX Design dan Frontend Development, khususnya merancang tampilan website maupun aplikasi.',
  },
  {
    id: 2,
    period: '2024 – 2025',
    role: 'UI/UX Designer',
    org: 'Website Kumon Pondok Mutiara',
    description:
      'Project kolaborasi Digital Talent Program yang dikerjakan dalam kelompok berisi berbagai peran. Saya berperan sebagai Hipster yang merancang UI/UX website LMS di Figma.',
  },
  {
    id: 3,
    period: '2024 – 2025',
    role: 'UI/UX Designer',
    org: 'Website Company Profile',
    description:
      'Project berkelompok di kelas Hipster. Prosesnya dimulai dari brainstorming dan wireframing, jadi riset dilakukan dari nol sampai tampilan websitenya selesai dirancang.',
  },
];

export default experienceData;