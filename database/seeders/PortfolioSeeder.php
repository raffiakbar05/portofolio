<?php

namespace Database\Seeders;

use App\Models\Education;
use App\Models\Experience;
use App\Models\Project;
use App\Models\Skill;
use Illuminate\Database\Seeder;

class PortfolioSeeder extends Seeder
{
    public function run(): void
    {
        Project::query()->delete();
        Experience::query()->delete();
        Education::query()->delete();
        Skill::query()->delete();

        $projects = [
            [
                'title' => 'Redesain KAI Access Mobile App',
                'category' => 'UI/UX Design, Mobile App',
                'description' => 'Konsep perancangan ulang UI/UX aplikasi KAI Access untuk pemesanan tiket kereta yang lebih praktis dan modern.',
                'image_url' => '/images/redesign-kai-access.jpg',
                'image_position' => '50% 50%',
                'link_url' => 'https://www.figma.com/design/AwFc1ZGgz81U13GxQJnuDC/Hipster?node-id=0-1&t=YEYVyEmc7VeAcUmm-1',
                'featured' => true,
                'sort_order' => 1,
            ],
            [
                'title' => 'Jajanan Delta',
                'category' => 'Website, Frontend',
                'description' => 'Website promosi kuliner khas Sidoarjo dengan katalog jajanan tradisional yang interaktif dan menarik.',
                'image_url' => '/images/JajananDelta.jpg',
                'image_position' => '50% 50%',
                'link_url' => 'https://github.com/raffiakbar05/jajanan-delta.git',
                'featured' => true,
                'sort_order' => 2,
            ],
            [
                'title' => 'WayangVerse',
                'category' => 'Website, Budaya Interaktif',
                'description' => 'Platform panggung wayang digital interaktif 2D untuk melestarikan seni budaya wayang secara modern.',
                'image_url' => '/images/wayangverse.jpg',
                'image_position' => '50% 50%',
                'link_url' => 'https://wayang-phi.vercel.app',
                'featured' => true,
                'sort_order' => 3,
            ],
            [
                'title' => 'CekelanAI',
                'category' => 'Website, AI Split Bill',
                'description' => 'Aplikasi cerdas berbasis AI untuk membagi tagihan pembayaran secara cepat, otomatis, dan akurat.',
                'image_url' => '/images/cekelanAI.jpg',
                'image_position' => '50% 50%',
                'link_url' => 'https://github.com/shn3vnn/project-ai.git',
                'featured' => true,
                'sort_order' => 4,
            ],
            [
                'title' => 'Desain Website Property Company Profile',
                'category' => 'UI/UX Design, Website Property',
                'description' => 'Website company profile Surya Group Property untuk showcase hunian impian dan listing proyek unggulan.',
                'image_url' => '/images/company-profile-property.jpg',
                'image_position' => '50% 50%',
                'link_url' => 'https://www.figma.com/design/vIGoSouUaeWlz2U42AbQrQ/company-profile?node-id=0-1&t=utivyNtfF7rSYYDi-1',
                'featured' => true,
                'sort_order' => 5,
            ],
            [
                'title' => 'Desain Employee Management Dashboard',
                'category' => 'UI/UX Design, Web Dashboard',
                'description' => 'Desain dashboard manajemen karyawan Palapa Taxi untuk monitoring presensi, cuti, dan kontrol admin.',
                'image_url' => '/images/dashboard-palapa.jpg',
                'image_position' => '50% 50%',
                'link_url' => 'https://github.com/raffiakbar05',
                'featured' => true,
                'sort_order' => 6,
            ],
            [
                'title' => 'Donasi Sosial',
                'category' => 'Frontend, Website',
                'description' => 'Website platform donasi online untuk memudahkan penyaluran bantuan sosial secara transparan.',
                'image_url' => '/images/landing page.jpg',
                'image_position' => '50% 40%',
                'link_url' => 'https://github.com/raffiakbar05/website-donasi-sosial_frontend.git',
                'featured' => false,
                'sort_order' => 7,
            ],
            [
                'title' => 'Kumon Pondok Mutiara',
                'category' => 'UI/UX Design, Website LMS',
                'description' => 'Desain antarmuka website LMS Kumon Pondok Mutiara untuk mendukung pembelajaran siswa secara terstruktur.',
                'image_url' => '/images/foto_website-kumon.jpg',
                'image_position' => '40% 20%',
                'link_url' => 'https://www.figma.com/design/DBhtvCI9TrEiw5dqN51GmR/project-kumon--lms-?node-id=101-198&t=rKbBufsqlbCGyZ4Q-1',
                'featured' => false,
                'sort_order' => 8,
            ],
        ];

        foreach ($projects as $project) {
            Project::create($project);
        }

        $experiences = [
            [
                'period' => 'Mei 2026 – Present',
                'role' => 'Intern UI/UX Designer',
                'org' => 'Jobnation IT Source',
                'description' => 'Berperan sebagai UI/UX Designer Intern dalam mengerjakan UI Design untuk kebutuhan Jobnation dan berbagai project klien, mulai dari memahami kebutuhan hingga menghasilkan desain digital menggunakan Figma.',
                'sort_order' => 1,
            ],
            [
                'period' => 'Jul 2024 – Jul 2025',
                'role' => 'Kelas Hipster',
                'org' => 'Digital Talent Program',
                'description' => 'Mengikuti Digital Talent Program saat kelas XI dan memilih kelas Hipster. Dari program ini saya mendalami UI/UX Design dan Frontend Development, khususnya merancang tampilan website maupun aplikasi.',
                'sort_order' => 2,
            ],
        ];

        foreach ($experiences as $experience) {
            Experience::create($experience);
        }

        Education::create([
            'institution' => 'SMK TELKOM SIDOARJO',
            'degree' => 'Jurusan Sistem Informasi Jaringan Aplikasi',
            'period' => '2023 - Present',
            'description' => 'Fokus pada pengembangan perangkat lunak, desain antarmuka pengguna, dan analisis data.',
            'logo_url' => '/images/logo_sekolah.jpg',
            'sort_order' => 1,
        ]);

        $skills = [
            ['name' => 'Figma', 'type' => 'hard', 'icon_key' => 'figma', 'color' => null, 'sort_order' => 1],
            ['name' => 'HTML', 'type' => 'hard', 'icon_key' => 'html', 'color' => '#E34F26', 'sort_order' => 2],
            ['name' => 'CSS', 'type' => 'hard', 'icon_key' => 'css', 'color' => '#1572B6', 'sort_order' => 3],
            ['name' => 'JavaScript', 'type' => 'hard', 'icon_key' => 'javascript', 'color' => '#F7DF1E', 'sort_order' => 4],
            ['name' => 'React JS', 'type' => 'hard', 'icon_key' => 'react', 'color' => '#61DAFB', 'sort_order' => 5],
            ['name' => 'Laravel', 'type' => 'hard', 'icon_key' => 'laravel', 'color' => '#FF2D20', 'sort_order' => 6],
            ['name' => 'Kerja Tim', 'type' => 'soft', 'icon_key' => 'teamwork', 'color' => '#4CAF50', 'sort_order' => 1],
            ['name' => 'Kreativitas', 'type' => 'soft', 'icon_key' => 'creativity', 'color' => '#FFC107', 'sort_order' => 2],
            ['name' => 'Komunikasi', 'type' => 'soft', 'icon_key' => 'communication', 'color' => '#2196F3', 'sort_order' => 3],
            ['name' => 'Manajemen Waktu', 'type' => 'soft', 'icon_key' => 'time_management', 'color' => '#FF9800', 'sort_order' => 4],
        ];

        foreach ($skills as $skill) {
            Skill::create($skill);
        }
    }
}
