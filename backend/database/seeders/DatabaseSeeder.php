<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Page;
use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\Service;
use App\Models\Doctor;
use App\Models\Navigation;
use App\Models\PromoBanner;
use App\Models\Testimonial;
use App\Models\Faq;
use App\Models\Article;
use App\Models\Branch;
use App\Models\SiteSetting;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 0. Default Admin Users
        User::updateOrCreate(
            ['email' => 'admin@cms.com'],
            [
                'name' => 'Super Administrator',
                'password' => Hash::make('password'),
            ]
        );

        // 1. Seed Product Categories
        $defaultCategories = [
            [
                'name' => 'Pereda Nyeri',
                'slug' => 'pereda-nyeri',
                'description' => 'Obat pereda rasa sakit, pusing, nyeri sendi, dan penurun demam.',
            ],
            [
                'name' => 'Batuk & Pilek',
                'slug' => 'batuk-pilek',
                'description' => 'Sirup, tablet, dan pelega hidung untuk meredakan flu dan batuk.',
            ],
            [
                'name' => 'Suplemen Kesehatan',
                'slug' => 'suplemen-kesehatan',
                'description' => 'Suplemen omega, kesehatan jantung, multivitamin, dan stamina.',
            ],
            [
                'name' => 'Vitamin & Mineral',
                'slug' => 'vitamin-mineral',
                'description' => 'Vitamin harian dan suplemen daya tahan tubuh.',
            ],
            [
                'name' => 'Antibiotik & Resep',
                'slug' => 'antibiotik-resep',
                'description' => 'Obat dengan pengawasan resep dokter klinik.',
            ],
            [
                'name' => 'Perawatan Kulit & Luka',
                'slug' => 'perawatan-kulit-luka',
                'description' => 'Antiseptik, salep luka, perban steril, dan perawatan kulit.',
            ],
        ];

        foreach ($defaultCategories as $cat) {
            ProductCategory::updateOrCreate(['slug' => $cat['slug']], $cat);
        }

        // 2. Default Dynamic Pages
        User::updateOrCreate(
            ['email' => 'admin@ameliamedika.com'],
            [
                'name' => 'Admin Amelia Medika',
                'password' => Hash::make('admin12345'),
            ]
        );

        User::updateOrCreate(
            ['email' => 'admin@klinikameliamedika.com'],
            [
                'name' => 'Admin Klinik Amelia Medika',
                'password' => Hash::make('admin12345'),
            ]
        );

        // 1. Create Dynamic Pages
        Page::updateOrCreate(
            ['slug' => 'company-profile'],
            [
                'title' => 'Profil Klinik Amelia Medica - Layanan Medis & Kesehatan Terpercaya',
                'content' => "Klinik Amelia Medica adalah fasilitas pelayanan kesehatan yang berdedikasi memberikan perawatan medis komprehensif, bermutu tinggi, dan terjangkau bagi masyarakat.\n\n**Alamat Klinik**:\nJl. Raya Pulo Gebang No.Kel, RT.5/RW.4, Ujung Menteng, Kec. Cakung, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13960\n\n**Kontak & Panggilan**:\n- Telepon: (021) 480 9168\n- WhatsApp: 08983854000\n- [Buka Lokasi di Google Maps](https://maps.app.goo.gl/hUxfCRysZnQ7wtqA9)\n\nKami melayani 8 poli dan tindakan medis terpadu: Poli Umum, Rumah Khitan, Poli Gigi, Homecare Gardenia, Perawatan Luka, Pelayanan Ibu & Anak, Beauty Clinic, dan Physio and Pain Clinic.",
                'meta_title' => 'Profil Klinik Amelia Medica | Jakarta Timur',
                'meta_description' => 'Profil Klinik Amelia Medica Jl. Raya Pulo Gebang, Ujung Menteng, Cakung, Jakarta Timur. Melayani Poli Umum, Gigi, Khitan, Ibu & Anak, dan Homecare.',
            ]
        );

        Page::updateOrCreate(
            ['slug' => 'services'],
            [
                'title' => 'Layanan Medis & Perawatan Kesehatan Terpadu',
                'content' => "Klinik Amelia Medica menyediakan 8 layanan kesehatan komprehensif dan terpercaya:\n\n1. **Poli Umum**: Pemeriksaan kesehatan umum, konsultasi medis primer, dan skrining awal.\n2. **Rumah Khitan**: Khitan modern anak dan dewasa metode klem & laser minim nyeri dan steril.\n3. **Poli Gigi**: Perawatan gigi dan mulut lengkap seperti scaling, tambal gigi, dan cabut gigi.\n4. **Homecare Gardenia**: Perawatan kesehatan intensif, pendampingan lansia, dan pasca rawat inap di rumah.\n5. **Perawatan Luka**: Spesialis perawatan luka diabetes (gangren), luka bakar, dan luka pasca bedah modern dressing.\n6. **Pelayanan Ibu dan Anak**: Pemeriksaan kehamilan, imunisasi, konsultasi laktasi, dan baby spa.\n7. **Beauty Clinic**: Perawatan estetika wajah premium seperti facial glowing, peeling, dan microneedling.\n8. **Physio and Pain Clinic**: Fisioterapi, terapi cedera olahraga, dan penanganan nyeri sendi kronis.",
                'meta_title' => 'Layanan Kesehatan & Medis | Klinik Amelia Medica',
                'meta_description' => 'Jelajahi 8 layanan medis unggulan Klinik Amelia Medica: Poli Umum, Rumah Khitan, Poli Gigi, Homecare Gardenia, Perawatan Luka, Pelayanan Ibu dan Anak, Beauty Clinic, serta Physio and Pain Clinic.',
            ]
        );

        Page::updateOrCreate(
            ['slug' => 'products'],
            [
                'title' => 'Over-the-Counter Products',
                'content' => 'Browse our carefully curated selection of safe, reliable, and clinically approved over-the-counter medications and health supplements. Available for immediate purchase.',
                'meta_title' => 'Over-the-Counter Products | Klinik Amelia Medica',
                'meta_description' => 'Browse our carefully curated selection of safe, reliable, and clinically approved over-the-counter medications and health supplements.',
            ]
        );

        Page::updateOrCreate(
            ['slug' => 'home'],
            [
                'title' => 'Klinik Amelia Medica Layanan Perawatan Kesehatan & Klinik Pratama',
                'content' => 'Menghadirkan kenyamanan klinik dan pelayanan kesehatan prima langsung untuk Anda dan keluarga. Didukung oleh dokter berpengalaman, perawat bersertifikasi, steril, aman, dan siap melayani kebutuhan Anda.',
                'meta_title' => 'Klinik Amelia Medica | Layanan Perawatan Kesehatan & Klinik Pratama',
                'meta_description' => 'Klinik Amelia Medica menyediakan layanan Poli Umum, Rumah Khitan, Poli Gigi, Homecare, Perawatan Luka, Ibu & Anak, Beauty Clinic, dan Fisioterapi di Cakung, Jakarta Timur.',
                'company_name' => 'Klinik Amelia Medica',
                'logo_icon' => 'Activity',
            ]
        );

        // 3. Create Pharmacy OTC Products (Image 3 Catalog)
        Product::updateOrCreate(
            ['slug' => 'ibuprofen-400mg'],
            [
                'name' => 'Ibuprofen 400mg',
                'description' => 'Effective relief from minor aches, pains, and fever reduction. Fast-acting formula designed for quick absorption.',
                'image_url' => 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=600&auto=format&fit=crop',
                'tokopedia_url' => 'https://www.tokopedia.com',
                'shopee_url' => 'https://shopee.co.id',
                'price' => 'Rp 35.000',
                'category' => 'PEREDA NYERI',
                'stock_status' => 'Tersedia',
                'meta_title' => 'Beli Ibuprofen 400mg Online | Apotek Klinik Amelia Medica',
                'meta_description' => 'Meredakan sakit kepala, sakit gigi, nyeri otot, dan demam dengan tablet Ibuprofen 400mg dari Klinik Amelia Medica.',
            ]
        );

        Product::updateOrCreate(
            ['slug' => 'cough-suppressant-syrup'],
            [
                'name' => 'Cough Suppressant Syrup',
                'description' => 'Soothes throat irritation and controls persistent coughing for up to 8 hours. Non-drowsy daytime formula.',
                'image_url' => 'https://images.unsplash.com/photo-1550572017-edd951b55104?q=80&w=600&auto=format&fit=crop',
                'tokopedia_url' => 'https://www.tokopedia.com',
                'shopee_url' => 'https://shopee.co.id',
                'price' => 'Rp 55.000',
                'category' => 'BATUK & PILEK',
                'stock_status' => 'Tersedia',
                'meta_title' => 'Sirup Obat Batuk Non-Drowsy - Klinik Amelia Medica',
                'meta_description' => 'Meredakan batuk kering dan melegakan tenggorokan dengan sirup obat batuk pilihan dari Klinik Amelia Medica.',
            ]
        );

        Product::updateOrCreate(
            ['slug' => 'vitamin-c-1000mg'],
            [
                'name' => 'Vitamin C 1000mg',
                'description' => 'High-strength immune system support. Includes bioflavonoids for enhanced absorption and daily wellness.',
                'image_url' => 'https://images.unsplash.com/photo-1616679911721-eff6eec18fcd?q=80&w=600&auto=format&fit=crop',
                'tokopedia_url' => 'https://www.tokopedia.com',
                'shopee_url' => 'https://shopee.co.id',
                'price' => 'Rp 120.000',
                'category' => 'SUPLEMEN KESEHATAN',
                'stock_status' => 'Tersedia',
                'meta_title' => 'Suplemen Vitamin C 1000mg | Klinik Amelia Medica',
                'meta_description' => 'Tingkatkan daya tahan tubuh dan kebugaran harian dengan suplemen Vitamin C 1000mg dari Klinik Amelia Medica.',
            ]
        );

        Product::updateOrCreate(
            ['slug' => 'omega-3-fish-oil'],
            [
                'name' => 'Omega-3 Fish Oil',
                'description' => 'High-quality Omega-3 fatty acids designed to support heart health and cognitive function. Clinically tested and verified for purity.',
                'image_url' => 'https://images.unsplash.com/photo-1559087867-ce4c91325525?q=80&w=600&auto=format&fit=crop',
                'tokopedia_url' => 'https://www.tokopedia.com',
                'shopee_url' => 'https://shopee.co.id',
                'price' => 'Rp 215.000',
                'category' => 'SUPLEMEN KESEHATAN',
                'stock_status' => 'Stok Menipis',
                'meta_title' => 'Kapsul Omega-3 Fish Oil Premium - Klinik Amelia Medica',
                'meta_description' => 'Mendukung kesehatan jantung, daya ingat, dan persendian dengan kapsul Omega-3 murni dari Klinik Amelia Medica.',
            ]
        );

        Product::updateOrCreate(
            ['slug' => 'paracetamol-500mg'],
            [
                'name' => 'Paracetamol 500mg',
                'description' => 'Gentle on the stomach. Effective for headaches, toothaches, and reducing cold and flu symptoms.',
                'image_url' => 'https://images.unsplash.com/photo-1576071806257-6b8241bc9ba1?q=80&w=600&auto=format&fit=crop',
                'tokopedia_url' => 'https://www.tokopedia.com',
                'shopee_url' => 'https://shopee.co.id',
                'price' => 'Rp 15.000',
                'category' => 'PEREDA NYERI',
                'stock_status' => 'Tersedia',
                'meta_title' => 'Pereda Demam & Nyeri Paracetamol 500mg | Klinik Amelia Medica',
                'meta_description' => 'Meredakan rasa nyeri dan menurunkan demam secara lembut dan aman untuk lambung dari Klinik Amelia Medica.',
            ]
        );

        Product::updateOrCreate(
            ['slug' => 'nasal-decongestant-spray'],
            [
                'name' => 'Nasal Decongestant Spray',
                'description' => 'Fast-acting relief for nasal congestion associated with allergies, hay fever, and common colds. Relieves sinus pressure.',
                'image_url' => 'https://images.unsplash.com/photo-1607619056574-7b8d304a3b24?q=80&w=600&auto=format&fit=crop',
                'tokopedia_url' => 'https://www.tokopedia.com',
                'shopee_url' => 'https://shopee.co.id',
                'price' => 'Rp 85.000',
                'category' => 'BATUK & PILEK',
                'stock_status' => 'Tersedia',
                'meta_title' => 'Semprotan Hidung Tersumbat Nasal Spray - Klinik Amelia Medica',
                'meta_description' => 'Melegakan hidung tersumbat akibat flu dan alergi dengan cepat dari Klinik Amelia Medica.',
            ]
        );

        // 4. Clean up any obsolete services and ensure ONLY the 8 authorized services exist in DB
        $allowedSlugs = [
            'poli-umum',
            'rumah-khitan',
            'poli-gigi',
            'homecare-gardenia',
            'perawatan-luka',
            'pelayanan-ibu-anak',
            'beauty-clinic',
            'physio-pain-clinic',
        ];
        Service::whereNotIn('slug', $allowedSlugs)->delete();

        // 4.1. Create/Update the 8 Clinical Services
        Service::updateOrCreate(
            ['slug' => 'poli-umum'],
            [
                'name' => 'Poli Umum',
                'description' => 'Layanan pemeriksaan kesehatan umum, konsultasi medis primer, skrining kesehatan awal, dan penanganan penyakit ringan oleh dokter umum berpengalaman.',
                'icon' => 'Stethoscope',
                'is_wide' => false,
                'image_url' => 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop',
                'equipments' => 'Tensimeter Digital, Stetoskop Littmann, Termometer Inframerah, Alat Cek Gula Darah & Kolesterol, Pulse Oximeter, Otoskop Telinga',
                'service_type' => 'Rawat Jalan & Kunjungan Rumah (Home Visit)',
                'location' => 'Klinik Amelia Medica Cakung & Home Visit Jabodetabek',
                'operational_guide' => "1. Pendaftaran: Pasien dapat datang langsung ke poliklinik atau melakukan reservasi via WhatsApp.\n2. Pemeriksaan Tanda Vital: Pengukuran tekanan darah, denyut nadi, suhu tubuh, dan saturasi oksigen oleh perawat.\n3. Konsultasi Dokter: Anamnesis mendalam, pemeriksaan fisik, penegakan diagnosis, dan pemberian resep obat rasional.\n4. Skrining & Laboratorium Sederhana: Pemeriksaan gula darah, asam urat, dan kolesterol instan sesuai indikasi medis.\n5. Layanan Home Visit: Dokter umum dan perawat dapat berkunjung ke rumah untuk pasien yang memiliki keterbatasan mobilitas.",
                'booking_title' => 'Jadwalkan Konsultasi Poli Umum',
                'booking_note' => 'Konsultasi dokter umum tatap muka di klinik maupun kunjungan visit ke rumah Anda. Bebas antre dengan reservasi online.',
                'booking_status_slot' => 'Buka Setiap Hari (08:00 - 21:00)',
                'booking_estimation' => 'Konfirmasi Instan via WhatsApp (< 15 Menit)',
                'booking_cta_text' => 'Konsultasi Dokter Umum Sekarang',
                'whatsapp_number' => '628983854000',
                'packages' => [
                    ['name' => 'Konsultasi Dokter Umum', 'price' => 'Rp 75.000', 'description' => 'Konsultasi tatap muka dan pemeriksaan fisik dasar oleh dokter umum.', 'features' => ['Pemeriksaan Tanda Vital', 'Resep Obat Medis', 'Konsultasi Medis 30 Menit']],
                    ['name' => 'Home Visit Dokter Umum', 'price' => 'Rp 195.000', 'description' => 'Dokter umum datang langsung ke rumah Anda untuk pemeriksaan privat.', 'features' => ['Kunjungan Rumah', 'Skrining Kesehatan Dasar', 'Bebas Biaya Transportasi Hub']],
                    ['name' => 'Skrining Kesehatan Lengkap', 'price' => 'Rp 120.000', 'description' => 'Pemeriksaan gula darah, asam urat, dan kolesterol total instan.', 'features' => ['Cek Gula Darah', 'Cek Kolesterol', 'Cek Asam Urat', 'Konsultasi Hasil Tes']]
                ],
                'gallery_images' => [
                    "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800",
                    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800",
                    "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800",
                    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=800"
                ]
            ]
        );

        Service::updateOrCreate(
            ['slug' => 'rumah-khitan'],
            [
                'name' => 'Rumah Khitan',
                'description' => 'Layanan khitan modern untuk anak dan dewasa menggunakan metode klem, laser, maupun konvensional. Steril, minim nyeri, aman, dan bergaransi kontrol gratis.',
                'icon' => 'Shield',
                'is_wide' => false,
                'image_url' => 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800&auto=format&fit=crop',
                'equipments' => 'Klem Khitan Sekali Pakai (Smart Klamp), Generator Laser Electrocauter, Free-needle Injector (Bebas Jarum Suntik), Set Bedah Minor Steril Stainless Steel',
                'service_type' => 'Tindakan Bedah Minor Khitan (Klinik & Home Visit)',
                'location' => 'Klinik Amelia Medica & Layanan Khitan ke Rumah',
                'operational_guide' => "1. Konsultasi & Asesmen Awal: Pengecekan riwayat medis anak/dewasa, ada tidaknya kelainan anatomis seperti fimosis atau mikropenis.\n2. Anestesi Bebas Jarum Suntik: Penggunaan alat injeksi bertekanan udara tanpa jarum untuk meminimalkan rasa takut dan nyeri pada anak.\n3. Prosedur Khitan Modern: Dilakukan oleh dokter/praktisi khitan tersertifikasi menggunakan metode Smart Klamp atau Laser Cauter steril.\n4. Pasca Tindakan: Anak dapat langsung berpakaian, memakai celana khitan khusus, dan beraktivitas ringan tanpa perban basah.\n5. Garansi Kontrol & Pendampingan: Gratis kontrol pelepasan klem atau pemantauan pemulihan luka hingga sembuh total.",
                'booking_title' => 'Pesan Jadwal Khitan Modern',
                'booking_note' => 'Pilih jadwal khitan yang nyaman untuk jagoan Anda. Tersedia layanan khitan privat di rumah dengan tenaga medis berpengalaman.',
                'booking_status_slot' => 'Jadwal Liburan & Akhir Pekan Tersedia',
                'booking_estimation' => 'Koordinasi Tim Medis < 1 Jam',
                'booking_cta_text' => 'Booking Jadwal Khitan Sekarang',
                'whatsapp_number' => '628983854000',
                'packages' => [
                    ['name' => 'Khitan Klem Anak', 'price' => 'Rp 1.650.000', 'description' => 'Metode klem modern sekali pakai, tanpa jahitan, anak bisa langsung mandi.', 'features' => ['Metode Smart Klamp', 'Bebas Jarum Suntik', 'Obat Pasca Tindakan', 'Gratis Kontrol Pasca Khitan']],
                    ['name' => 'Khitan Laser Anak', 'price' => 'Rp 1.850.000', 'description' => 'Metode electrocautery / laser minim perdarahan dengan proses penyembuhan cepat.', 'features' => ['Metode Laser Cauter', 'Bebas Perban Khusus', 'Paket Celana Khitan & Hadiah', 'Gratis Kontrol 1x']],
                    ['name' => 'Khitan Dewasa Premium', 'price' => 'Rp 2.450.000', 'description' => 'Layanan khitan privat dewasa dengan metode stapler / laser estetika tinggi.', 'features' => ['Metode Stapler / Laser', 'Privasi Terjamin 100%', 'Bebas Nyeri & Jahitan Rapi', 'Paket Kontrol & Obat Lengkap']]
                ],
                'gallery_images' => [
                    "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800",
                    "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800",
                    "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800",
                    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=800"
                ]
            ]
        );

        Service::updateOrCreate(
            ['slug' => 'poli-gigi'],
            [
                'name' => 'Poli Gigi',
                'description' => 'Layanan perawatan gigi dan mulut terlengkap seperti penambalan gigi, pencabutan, pembersihan karang gigi (scaling), dan konsultasi estetika dental.',
                'icon' => 'Heart',
                'is_wide' => false,
                'image_url' => 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=800',
                'equipments' => 'Dental Chair Elektrik Otomatis, Scaler Gigi Ultrasonik Steril, Light Curing LED Sinar Biru, Autoclave Sterilisator Alat Dental',
                'service_type' => 'Rawat Jalan Poli Gigi & Dental Care',
                'location' => 'Klinik Amelia Medica Cakung (Lantai 1)',
                'operational_guide' => "1. Pemeriksaan Visual & Intraoral: Evaluasi kondisi gigi geligi, gusi, dan jaringan rongga mulut oleh dokter gigi.\n2. Rencana Tindakan: Penjelasan prosedur, perkiraan biaya, dan opsi perawatan (misal penambalan komposit atau scaling).\n3. Sterilisasi Ketat: Semua instrumen dental disterilkan menggunakan autoclave bersuhu tinggi untuk mencegah kontaminasi silang.\n4. Pelaksanaan Tindakan: Perawatan gigi dilakukan secara higienis, lembut, dan minim rasa ngilu.\n5. Edukasi Dental Hygiene: Panduan menyikat gigi yang benar dan penjadwalan kontrol berkala setiap 6 bulan.",
                'booking_title' => 'Jadwalkan Kunjungan Poli Gigi',
                'booking_note' => 'Dapatkan senyum sehat dan percaya diri. Konsultasikan keluhan sakit gigi atau perawatan karang gigi bersama dokter gigi kami.',
                'booking_status_slot' => 'Buka Senin - Sabtu (Sesuai Jadwal Dokter Gigi)',
                'booking_estimation' => 'Respon Cepat WhatsApp (< 15 Menit)',
                'booking_cta_text' => 'Buat Janji Dokter Gigi',
                'whatsapp_number' => '628983854000',
                'packages' => [
                    ['name' => 'Scaling Gigi (Karang Gigi)', 'price' => 'Rp 150.000', 'description' => 'Pembersihan karang gigi menggunakan alat ultrasonic scaler terbaru.', 'features' => ['Pembersihan Karang Gigi Wajah', 'Polishing Gigi', 'Konsultasi Kesehatan Mulut']],
                    ['name' => 'Penambalan Gigi Komposit', 'price' => 'Rp 250.000', 'description' => 'Penambalan lubang gigi menggunakan bahan komposit sewarna gigi alami.', 'features' => ['Tambalan Sinar Komposit', 'Pemberian Antiseptik Cavity', 'Garansi Tambalan 1 Bulan']],
                    ['name' => 'Pencabutan Gigi Ringan', 'price' => 'Rp 200.000', 'description' => 'Pencabutan gigi susu anak atau gigi dewasa non-komplikasi dengan anestesi lokal.', 'features' => ['Anestesi Lokal Ringan', 'Tindakan Pencabutan Higienis', 'Obat Pereda Nyeri & Antibiotik']]
                ],
                'gallery_images' => [
                    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=800",
                    "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?q=80&w=800",
                    "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800",
                    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800"
                ]
            ]
        );

        Service::updateOrCreate(
            ['slug' => 'homecare-gardenia'],
            [
                'name' => 'Homecare Gardenia',
                'description' => 'Layanan perawatan kesehatan intensif di rumah (homecare) pasca rawat inap, perawatan lansia, pendampingan stroke, hingga pendampingan ibu pasca melahirkan.',
                'icon' => 'Heart',
                'is_wide' => true,
                'image_url' => 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800&auto=format&fit=crop',
                'equipments' => 'Tabung Oksigen Portable & Regulator, Kasur Dekubitus Anti-Luka Tekan, Nebulizer Compressor, Suction Pump Portable, Glucometer & Tensimeter Digital',
                'service_type' => 'Homecare Medis 24 Jam Non-Stop & Pendampingan Visit',
                'location' => 'Layanan Siaga Seluruh Wilayah Jabodetabek',
                'operational_guide' => "1. Asesmen Kebutuhan Pasien: Koordinasi awal dengan keluarga untuk mengetahui diagnosis rumah sakit dan kebutuhan alat medis pendukung.\n2. Penugasan Perawat Berlisensi: Pengiriman perawat yang memiliki Surat Tanda Registrasi (STR) aktif sesuai kualifikasi pasien (lansia, stroke, pasca bedah).\n3. Protokol Asuhan Keperawatan: Pemantauan tanda vital berkala, pemberian nutrisi via NGT, pemeliharaan kateter urin, dan pendampingan mobilisasi.\n4. Komunikasi Dokter Penanggung Jawab: Laporan kondisi harian kepada dokter pengawas untuk evaluasi terapi medis.\n5. Logistik Medis Terintegrasi: Pengantaran tabung oksigen, obat-obatan, dan perlengkapan steril langsung ke rumah pasien.",
                'booking_title' => 'Pesan Layanan Perawat Homecare',
                'booking_note' => 'Pendampingan medis profesional di rumah 24 jam non-stop atau kunjungan visit harian. Siaga koordinasi dalam hitungan menit.',
                'booking_status_slot' => 'Layanan Siaga 24 Jam Aktif Hari Ini',
                'booking_estimation' => 'Perawat Tiba di Lokasi < 2 Jam',
                'booking_cta_text' => 'Hubungi Koordinator Homecare WhatsApp',
                'whatsapp_number' => '628983854000',
                'packages' => [
                    ['name' => 'Perawat Lansia Harian', 'price' => 'Rp 250.000', 'description' => 'Pendampingan lansia harian oleh perawat terampil selama 12 jam visit.', 'features' => ['Membantu Mobilisasi & Makan', 'Monitoring Tanda Vital Harian', 'Pemeriksaan Obat Terjadwal']],
                    ['name' => 'Paket Perawat Lansia Mingguan', 'price' => 'Rp 1.500.000', 'description' => 'Perawatan lansia intensif di rumah selama 7 hari berturut-turut.', 'features' => ['Pendampingan 12 Jam/Hari', 'Latihan Fisik Ringan Pasien', 'Konsultasi Dokter Umum 1x/Minggu']],
                    ['name' => 'Paket Perawat Lansia Bulanan', 'price' => 'Rp 5.800.000', 'description' => 'Layanan asuhan keperawatan lansia penuh selama 30 hari di rumah.', 'features' => ['Perawat Standby 12 Jam/Hari', 'Fisioterapi Ringan 2x/Bulan', 'Evaluasi Medis Berkala', 'Gratis Cek Gula & Tensi']]
                ],
                'gallery_images' => [
                    "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800",
                    "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800",
                    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800",
                    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800"
                ]
            ]
        );

        Service::updateOrCreate(
            ['slug' => 'perawatan-luka'],
            [
                'name' => 'Perawatan Luka',
                'description' => 'Spesialis perawatan luka jangka panjang seperti luka diabetes (gangren), luka bakar, luka dekubitus, maupun luka jahitan pasca operasi dengan metode modern dressing.',
                'icon' => 'Layers',
                'is_wide' => false,
                'image_url' => 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop',
                'equipments' => 'Set Perban Ganti Balutan Steril, Balutan Modern Dressing (Hydrocolloid, Foam, Alginate), Cairan Pencuci Luka Khusus (Antiseptik Non-Sitotoksik), Wound Gel Salep Hidrogel',
                'service_type' => 'Spesialis Perawatan Luka Kronis & Pasca Operasi (Klinik & Home Visit)',
                'location' => 'Klinik Amelia Medica & Layanan Kunjungan Perawat Luka ke Rumah',
                'operational_guide' => "1. Penilaian Kondisi Luka (Wound Assessment): Pengukuran luas, kedalaman, tipe jaringan (nekrotik/slough/granulasi), dan ada tidaknya eksudat/infeksi.\n2. Debridement & Pembersihan Steril: Pembuangan jaringan mati secara higienis menggunakan cairan pencuci luka steril yang aman untuk jaringan sehat.\n3. Aplikasi Modern Wound Dressing: Pemilihan balutan modern yang menjaga kelembapan optimal (moist wound healing) guna mempercepat granulasi dan regenerasi kulit.\n4. Edukasi Kontrol Gula Darah & Nutrisi: Khusus pasien diabetes, perawat memberikan panduan nutrisi tinggi protein dan pemantauan kadar glukosa.\n5. Jadwal Ganti Balutan Berkala: Penjadwalan perawatan ulang setiap 2-3 hari sesuai perkembangan pemulihan luka.",
                'booking_title' => 'Jadwalkan Perawatan Luka di Rumah',
                'booking_note' => 'Perawat luka bersertifikasi siap datang ke rumah Anda dengan balutan modern dressing steril untuk mencegah infeksi dan amputasi.',
                'booking_status_slot' => 'Siaga Visit Hari Ini',
                'booking_estimation' => 'Koordinasi Jadwal Visit < 30 Menit',
                'booking_cta_text' => 'Pesan Layanan Perawat Luka',
                'whatsapp_number' => '628983854000',
                'packages' => [
                    ['name' => 'Perawatan Luka Jahitan', 'price' => 'Rp 125.000', 'description' => 'Perawatan luka jahitan pasca operasi atau cedera ringan menggunakan antiseptik.', 'features' => ['Pembersihan Luka Steril', 'Ganti Balutan / Perban', 'Edukasi Kebersihan Luka']],
                    ['name' => 'Perawatan Luka Diabetes', 'price' => 'Rp 195.000', 'description' => 'Perawatan luka gangren diabetes melitus menggunakan balutan modern dressing.', 'features' => ['Debridement Jaringan Mati', 'Modern Wound Dressing', 'Mengurangi Resiko Amputasi', 'Wound Gel Pelembab Luka']],
                    ['name' => 'Ganti Balutan Pasca Operasi', 'price' => 'Rp 150.000', 'description' => 'Perawatan luka bedah mayor agar terhindar dari infeksi bakteri.', 'features' => ['Sterilisasi Area Luka', 'Pemasangan Plester Waterproof', 'Angkat Jahitan (jika ada jadwal)']]
                ],
                'gallery_images' => [
                    "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800",
                    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800",
                    "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800",
                    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=800"
                ]
            ]
        );

        Service::updateOrCreate(
            ['slug' => 'pelayanan-ibu-anak'],
            [
                'name' => 'Pelayanan Ibu dan Anak',
                'description' => 'Pemeriksaan kehamilan rutin, imunisasi anak, konsultasi laktasi, tumbuh kembang balita, hingga baby massage dan spa bayi yang aman.',
                'icon' => 'Beaker',
                'is_wide' => false,
                'image_url' => 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800&auto=format&fit=crop',
                'equipments' => 'Timbangan Bayi Digital Akurat, Pengukur Panjang Badan & Lingkar Kepala, Set Vaksin Cold-chain Terverifikasi, Minyak Baby Massage Alami Hypoallergenic',
                'service_type' => 'Poli KIA, Kebidanan & Baby Spa (Klinik & Homecare)',
                'location' => 'Klinik Amelia Medica & Layanan Bidan Home Visit',
                'operational_guide' => "1. Konsultasi Bidan & Pemeriksaan Awal: Evaluasi tanda vital ibu hamil/bayi, pemantauan kenaikan berat badan, dan buku KIA.\n2. Imunisasi Standar Kemenkes: Pemberian vaksin anak dengan rantai dingin (cold chain) terjamin untuk menjaga potensi vaksin.\n3. Baby Massage & Perawatan Tali Pusat: Pijat stimulasi motorik bayi yang lembut serta perawatan tali pusat bayi baru lahir secara higienis.\n4. Konseling Laktasi & Pijat Oksitosin: Edukasi pelekatan menyusui yang benar dan terapi pijat punggung/payudara untuk mengatasi sumbatan ASI.\n5. Monitoring Tumbuh Kembang: Evaluasi perkembangan motorik kasar, motorik halus, dan bahasa sesuai grafik pertumbuhan WHO.",
                'booking_title' => 'Jadwalkan Layanan Ibu & Anak',
                'booking_note' => 'Bidan berlisensi kami siap mendampingi masa kehamilan, pasca melahirkan, dan perawatan buah hati tercinta di rumah Anda.',
                'booking_status_slot' => 'Buka Setiap Hari (Klinik & Home Visit)',
                'booking_estimation' => 'Konfirmasi Bidan < 20 Menit',
                'booking_cta_text' => 'Konsultasi Bidan via WhatsApp',
                'whatsapp_number' => '628983854000',
                'packages' => [
                    ['name' => 'Imunisasi Dasar Bayi', 'price' => 'Rp 180.000', 'description' => 'Imunisasi wajib bayi datang ke rumah tanpa harus mengantre di puskesmas.', 'features' => ['Vaksin Original Cold-chain', 'Skrining Tumbuh Kembang', 'Edukasi Penanganan KIPI']],
                    ['name' => 'Baby Massage & Spa', 'price' => 'Rp 150.000', 'description' => 'Pijat relaksasi bayi oleh bidan tersertifikasi untuk meningkatkan nafsu makan.', 'features' => ['Pijat Bayi 45 Menit', 'Minyak Pijat Alami Wewangian', 'Konsultasi Gizi & Balita']],
                    ['name' => 'Pijat Laktasi Ibu Menyusui', 'price' => 'Rp 175.000', 'description' => 'Terapi pijat payudara untuk melancarkan produksi ASI bagi ibu pasca melahirkan.', 'features' => ['Pijat Laktasi 60 Menit', 'Terapi Kompres Hangat/Dingin', 'Konsultasi Bimbingan ASI Eksklusif']]
                ],
                'gallery_images' => [
                    "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800",
                    "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800",
                    "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800",
                    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800"
                ]
            ]
        );

        Service::updateOrCreate(
            ['slug' => 'beauty-clinic'],
            [
                'name' => 'Beauty Clinic',
                'description' => 'Perawatan kecantikan dan estetika wajah premium seperti facial treatment, chemical peeling, microneedling, acne care, dan anti-aging therapy oleh dokter estetika.',
                'icon' => 'Sparkles',
                'is_wide' => false,
                'image_url' => 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?q=80&w=800&auto=format&fit=crop',
                'equipments' => 'Mesin Facial Microdermabrasi Hydro-Peel, Alat Microneedle Derma Pen Elektrik, Lampu Terapi Foton PDT (Photo Dynamic Therapy), Set Chemical Peeling Medis',
                'service_type' => 'Klinik Kecantikan & Estetika Medis',
                'location' => 'Amelia Medica Beauty Center (Lantai 2)',
                'operational_guide' => "1. Skin Analysis & Konsultasi Dokter: Analisis jenis kulit wajah, masalah pigmentasi, jerawat, atau penuaan dini.\n2. Double Cleansing & Steaming: Pembersihan mendalam untuk membuka pori-pori dan melunakkan komedo.\n3. Tindakan Ekstraksi & Tindakan Medis: Ekstraksi komedo steril atau prosedur microneedling / chemical peeling oleh dokter estetika.\n4. Terapi Lampu PDT & Masker Soothing: Penggunaan cahaya foton LED untuk membunuh bakteri jerawat dan meredakan kemerahan kulit.\n5. Rekomendasi Skincare Medis: Pemilihan produk perawatan harian berizin BPOM sesuai indikasi kulit pasien.",
                'booking_title' => 'Reservasi Perawatan Estetika',
                'booking_note' => 'Manjakan kulit Anda dengan perawatan wajah berkualitas medis. Dapatkan kulit sehat, bersih, dan glowing bercahaya.',
                'booking_status_slot' => 'Buka Setiap Hari (10:00 - 19:00 WIB)',
                'booking_estimation' => 'Konfirmasi Reservasi Instan (< 15 Menit)',
                'booking_cta_text' => 'Booking Jadwal Facial & Treatment',
                'whatsapp_number' => '628983854000',
                'packages' => [
                    ['name' => 'Facial Glowing Premium', 'price' => 'Rp 250.000', 'description' => 'Perawatan wajah mendalam untuk mencerahkan kulit kusam dan mengangkat komedo.', 'features' => ['Double Cleansing & Scrub', 'Ekstraksi Komedo Higienis', 'Masker Serum Glowing', 'PDT Blue/Red Light Therapy']],
                    ['name' => 'Chemical Peeling Acne', 'price' => 'Rp 350.000', 'description' => 'Pengelupasan kulit ringan dengan bahan kimia khusus untuk meredakan jerawat aktif.', 'features' => ['Acne Cleansing', 'Chemical Peeling Serum', 'Netralisasi Kulit Wajah', 'Masker Soothing Anti-Iritasi']],
                    ['name' => 'Microneedling / Dermapen Wajah', 'price' => 'Rp 550.000', 'description' => 'Terapi induksi kolagen menggunakan jarum mikro untuk memudarkan scar/bopeng.', 'features' => ['Anestesi Krim Wajah 30 Menit', 'Tindakan Dermapen Steril', 'Serum EGF Rekonstruksi Kulit', 'Gratis Masker Cooling Gel']]
                ],
                'gallery_images' => [
                    "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?q=80&w=800",
                    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800",
                    "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=800",
                    "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=800"
                ]
            ]
        );

        Service::updateOrCreate(
            ['slug' => 'physio-pain-clinic'],
            [
                'name' => 'Physio and Pain Clinic',
                'description' => 'Layanan fisioterapi, rehabilitasi pasca stroke, terapi cedera olahraga, dan penanganan nyeri otot atau sendi kronis (low back pain, frozen shoulder).',
                'icon' => 'Heart',
                'is_wide' => true,
                'image_url' => 'https://images.unsplash.com/photo-1582750433449-6490e28c9f78?q=80&w=800&auto=format&fit=crop',
                'equipments' => 'Lampu Terapi Infrared (IRR) Medis, Mesin TENS (Transcutaneous Electrical Nerve Stimulation), Ultrasound Therapy 1 & 3 MHz, Matras & Karet Resistensi Fisioterapi',
                'service_type' => 'Fisioterapi, Terapi Nyeri & Rehab Medik (Klinik & Home Visit)',
                'location' => 'Klinik Amelia Medica & Layanan Fisioterapis ke Rumah',
                'operational_guide' => "1. Asesmen Fisioterapi & Postur: Evaluasi lingkup gerak sendi (ROM), kekuatan otot, dan sumber titik nyeri (trigger point).\n2. Terapi Fisik Modalitas: Aplikasi radiasi infra merah (IRR) untuk relaksasi otot dan stimulasi listrik TENS untuk menghambat impuls nyeri saraf.\n3. Terapi Ultrasound: Penetrasi gelombang suara mikro untuk meredakan radang tendon/ligamen pada nyeri kronis.\n4. Exercise Therapy (Latihan Fungsional): Latihan penguatan otot, peregangan aktif/pasif, dan perbaikan pola jalan.\n5. Home Program Edukasi: Latihan mandiri sederhana yang aman dilakukan pasien di rumah untuk mempercepat pemulihan fungsi tubuh.",
                'booking_title' => 'Jadwalkan Sesi Fisioterapi',
                'booking_note' => 'Bebaskan diri dari nyeri sendi, sakit pinggang, atau jalani pemulihan pasca stroke bersama fisioterapis profesional di klinik atau rumah.',
                'booking_status_slot' => 'Jadwal Fisioterapi Tersedia Hari Ini',
                'booking_estimation' => 'Konfirmasi Terapis < 30 Menit',
                'booking_cta_text' => 'Konsultasi Fisioterapi WhatsApp',
                'whatsapp_number' => '628983854000',
                'packages' => [
                    ['name' => 'Fisioterapi Stroke', 'price' => 'Rp 225.000', 'description' => 'Terapi latihan motorik bagi pasien kelumpuhan pasca stroke di rumah.', 'features' => ['Latihan Gerak Pasif/Aktif', 'Latihan Keseimbangan & Jalan', 'Edukasi Kemandirian Pasien']],
                    ['name' => 'Terapi Nyeri Sendi (Infrared)', 'price' => 'Rp 150.000', 'description' => 'Penyinaran lampu terapi infrared (IRR) dan terapi stimulasi listrik TENS.', 'features' => ['Penyinaran Infrared 20 Menit', 'Stimulasi Listrik TENS', 'Massage Terapi Area Nyeri']],
                    ['name' => 'Terapi Cedera Olahraga', 'price' => 'Rp 200.000', 'description' => 'Rehabilitasi fungsional otot dan sendi pasca cedera saat berolahraga.', 'features' => ['Asesmen Cedera Fisik', 'Kinesio Taping (bila perlu)', 'Latihan Penguatan Otot']]
                ],
                'gallery_images' => [
                    "https://images.unsplash.com/photo-1582750433449-6490e28c9f78?q=80&w=800",
                    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800",
                    "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800",
                    "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800"
                ]
            ]
        );

        // 5. Create Certified Doctor Specialists (matching the 8 clinical services)
        Doctor::updateOrCreate(
            ['name' => 'Dr. Sarah Jenkins'],
            [
                'specialty' => 'Poli Umum',
                'rating' => 4.8,
                'reviews' => 120,
                'availability' => "Senin, Rabu, Jumat\n09:00 - 16:30 WIB",
                'avatar' => 'https://images.unsplash.com/photo-1594824813573-246434e3b96f?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. Michael Chen'],
            [
                'specialty' => 'Pelayanan Ibu dan Anak',
                'rating' => 5.0,
                'reviews' => 85,
                'availability' => "Selasa, Kamis, Sabtu\n10:00 - 17:00 WIB",
                'avatar' => 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. Elena Rodriguez'],
            [
                'specialty' => 'Beauty Clinic',
                'rating' => 4.9,
                'reviews' => 60,
                'availability' => "Senin - Kamis\n08:00 - 14:00 WIB",
                'avatar' => 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. James Wilson'],
            [
                'specialty' => 'Poli Umum',
                'rating' => 4.9,
                'reviews' => 210,
                'availability' => "Senin - Jumat\n09:00 - 17:00 WIB",
                'avatar' => 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. Hendra Pratama, Sp.B'],
            [
                'specialty' => 'Perawatan Luka',
                'rating' => 4.9,
                'reviews' => 115,
                'availability' => "Senin, Rabu, Sabtu\n09:00 - 15:00 WIB",
                'avatar' => 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. David Miller'],
            [
                'specialty' => 'Physio and Pain Clinic',
                'rating' => 4.9,
                'reviews' => 110,
                'availability' => "Senin - Jumat\n09:00 - 16:00 WIB",
                'avatar' => 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. Lisa Warren'],
            [
                'specialty' => 'Beauty Clinic',
                'rating' => 4.7,
                'reviews' => 95,
                'availability' => "Senin, Selasa, Kamis\n10:00 - 18:00 WIB",
                'avatar' => 'https://images.unsplash.com/photo-1591604021695-0c69b7c05981?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. Kevin Patterson'],
            [
                'specialty' => 'Homecare Gardenia',
                'rating' => 4.8,
                'reviews' => 80,
                'availability' => "Selasa, Rabu, Jumat\n13:00 - 17:00 WIB",
                'avatar' => 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. Amanda Ross'],
            [
                'specialty' => 'Pelayanan Ibu dan Anak',
                'rating' => 5.0,
                'reviews' => 140,
                'availability' => "Senin, Rabu, Sabtu\n08:00 - 13:00 WIB",
                'avatar' => 'https://images.unsplash.com/photo-1579684389782-64d84b5e901a?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. Robert Chen'],
            [
                'specialty' => 'Physio and Pain Clinic',
                'rating' => 4.6,
                'reviews' => 75,
                'availability' => "Rabu, Kamis\n09:00 - 15:00 WIB",
                'avatar' => 'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. Sophia Martinez'],
            [
                'specialty' => 'Poli Gigi',
                'rating' => 4.9,
                'reviews' => 90,
                'availability' => "Selasa, Jumat\n10:00 - 16:00 WIB",
                'avatar' => 'https://images.unsplash.com/photo-1618498082410-b4aa22193b38?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. Jonathan Vance'],
            [
                'specialty' => 'Rumah Khitan',
                'rating' => 4.8,
                'reviews' => 105,
                'availability' => "Senin - Jumat\n08:30 - 16:30 WIB",
                'avatar' => 'https://images.unsplash.com/photo-1582750433449-6490e28c9f78?q=80&w=200&auto=format&fit=crop',
            ]
        );

        // 6. Create Header Dynamic Navigation (Global Header)
        Navigation::updateOrCreate(
            ['label' => 'Clinic'],
            [
                'url' => '/company-profile',
                'order' => 1,
            ]
        );

        Navigation::updateOrCreate(
            ['label' => 'Pharmacy'],
            [
                'url' => '/products',
                'order' => 2,
            ]
        );

        Navigation::updateOrCreate(
            ['label' => 'Doctors'],
            [
                'url' => '/services',
                'order' => 3,
            ]
        );

        // 7. Create Promo Banners
        PromoBanner::updateOrCreate(
            ['title' => 'PASANG SELANG MAKAN & KENCING'],
            [
                'subtitle' => 'Layanan NGT & Kateter Homecare',
                'price' => 'Rp 228.000',
                'original_price' => 'Rp 350.000',
                'badge' => 'Layanan Utama',
                'description' => 'Pemasangan selang makan (NGT) dan selang kencing (kateter urine) oleh perawat profesional berlisensi langsung di rumah Anda. Steril, aman, dan tanpa rasa cemas.',
                'benefits' => ['Perawat Berlisensi & Kompeten', 'Peralalan Medis Steril 100%', 'Edukasi Perawatan Keluarga'],
                'gradient' => 'from-teal-600 via-teal-700 to-emerald-800',
                'icon' => 'HeartPulse',
                'button_text' => 'Pesan Perawat Sekarang',
                'image_url' => 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=600&auto=format&fit=crop',
            ]
        );

        PromoBanner::updateOrCreate(
            ['title' => 'KHITAN PROFESIONAL DI RUMAH'],
            [
                'subtitle' => 'Khitan Homecare Anak & Dewasa',
                'price' => 'Rp 1.650.000',
                'original_price' => 'Rp 2.100.000',
                'badge' => 'Terpopuler',
                'description' => 'Metode khitan modern minim nyeri, tanpa jarum suntik, dan tanpa perban dengan proses penyembuhan cepat. Dilakukan oleh dokter spesialis / praktisi khitan berpengalaman.',
                'benefits' => ['Metode Modern (Klem/Laser)', 'Gratis Kontrol Pasca Tindakan', 'Paket Hadiah & Celana Khitan'],
                'gradient' => 'from-rose-600 via-pink-700 to-rose-800',
                'icon' => 'Sparkles',
                'button_text' => 'Konsultasi Khitan Gratis',
                'image_url' => 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=600&auto=format&fit=crop',
            ]
        );

        PromoBanner::updateOrCreate(
            ['title' => 'SUNTIK & INFUS VITAMIN BOOSTER'],
            [
                'subtitle' => 'Peningkat Imun & Kebugaran',
                'price' => 'Rp 150.000',
                'original_price' => 'Rp 250.000',
                'badge' => 'Promo Kesehatan',
                'description' => 'Jaga kebugaran tubuh dan tingkatkan imunitas Anda dengan terapi infus Vitamin C + Multivitamin dosis tinggi. Praktis dilakukan di rumah atau kantor Anda.',
                'benefits' => ['Bahan Vitamin Original Medis', 'Skrining Kesehatan Awal', 'Kembali Bugar dalam 45 Menit'],
                'gradient' => 'from-sky-600 via-indigo-700 to-indigo-800',
                'icon' => 'Syringe',
                'button_text' => 'Daftar Infus Imun',
                'image_url' => 'https://images.unsplash.com/photo-1607619056574-7b8d304a3b24?q=80&w=600&auto=format&fit=crop',
            ]
        );

        PromoBanner::updateOrCreate(
            ['title' => 'PERAWATAN LUKA DIABETES & BEDAH'],
            [
                'subtitle' => 'Perawatan Luka Kronis di Rumah',
                'price' => 'Rp 195.000',
                'badge' => 'Siaga Rawat',
                'description' => 'Perawatan luka pasca operasi, luka bakar, maupun luka kronis akibat diabetes (gangren) menggunakan metode modern dressing untuk mempercepat granulasi kulit.',
                'benefits' => ['Perawat Tersertifikasi CWCCA', 'Mengurangi Resiko Amputasi', 'Balutan Luka Modern & Kedap Air'],
                'gradient' => 'from-amber-600 via-orange-700 to-amber-800',
                'icon' => 'ShieldCheck',
                'button_text' => 'Pesan Kunjungan Rumah',
                'image_url' => 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600&auto=format&fit=crop',
            ]
        );

        // 8. Create Testimonials
        Testimonial::updateOrCreate(
            ['name' => 'Riza Hardian'],
            [
                'role' => 'Keluarga Pasien Stroke',
                'rating' => 5,
                'content' => 'Keluarga kami sangat terbantu dengan layanan pasang selang NGT di rumah. Perawatnya sangat sabar, telaten, dan selalu menerapkan protokol steril dengan ketat. Kami tidak perlu lagi repot bolak-balik rumah sakit.',
                'badge' => 'Homecare Gardenia',
            ]
        );

        Testimonial::updateOrCreate(
            ['name' => 'Kiki Fermana'],
            [
                'role' => 'Orang Tua Pasien Khitan',
                'rating' => 5,
                'content' => 'Dokter khitan homecare sangat ramah dan sabar. Anak saya awalnya ketakutan, tapi dengan teknik hipnoterapi dan tanpa jarum suntik, proses khitannya berjalan lancar sambil anak asyik main game. Luar biasa!',
                'badge' => 'Rumah Khitan',
            ]
        );

        Testimonial::updateOrCreate(
            ['name' => 'Babat Gilman'],
            [
                'role' => 'Pasien Infus Booster',
                'rating' => 5,
                'content' => 'Setelah pulih dari sakit, saya mencoba infus Vitamin C multivitamin di rumah. Responnya sangat cepat, perawat langsung datang 1 jam setelah booking. Tubuh terasa segar kembali dan pegal-pegal langsung hilang.',
                'badge' => 'Poli Umum',
            ]
        );

        Testimonial::updateOrCreate(
            ['name' => 'Siti Rahmawati'],
            [
                'role' => 'Keluarga Pasien Diabetes',
                'rating' => 5,
                'content' => 'Perawatan luka gangren diabetes ibu saya ditangani dengan sangat ahli oleh perawat Klinik Amelia Medica. Dengan balutan modern dressing, luka yang awalnya parah berangsur-angsur mengecil dan membaik.',
                'badge' => 'Perawatan Luka',
            ]
        );

        // 9. Create FAQs
        Faq::updateOrCreate(
            ['question' => 'Bagaimana cara memesan layanan home visit?'],
            [
                'answer' => 'Anda dapat melakukan pemesanan dengan menekan tombol WhatsApp pada setiap halaman paket layanan untuk terhubung langsung dengan koordinator medis kami.',
                'page_slug' => 'services',
                'order' => 1,
            ]
        );

        Faq::updateOrCreate(
            ['question' => 'Apakah perawat yang datang memiliki izin resmi?'],
            [
                'answer' => 'Ya, seluruh perawat dan bidan kami memiliki Surat Tanda Registrasi (STR) aktif dan lisensi resmi kompetensi dari Kemenkes RI.',
                'page_slug' => 'services',
                'order' => 2,
            ]
        );

        Faq::updateOrCreate(
            ['question' => 'Berapa lama persiapan perawat untuk tiba di rumah?'],
            [
                'answer' => 'Untuk pemesanan kunjungan reguler perawat akan datang sesuai jadwal. Untuk pemesanan darurat/siaga, koordinasi diselesaikan dalam waktu kurang dari 2 jam.',
                'page_slug' => 'services',
                'order' => 3,
            ]
        );

        Faq::updateOrCreate(
            ['question' => 'Bagaimana sistem pembayaran layanan homecare?'],
            [
                'answer' => 'Pembayaran dapat dilakukan dengan mudah melalui transfer bank resmi setelah perawat menyelesaikan tindakan kunjungan atau sesuai dengan paket kesepakatan.',
                'page_slug' => 'services',
                'order' => 4,
            ]
        );

        // 10. Create Health Articles (Berita & Informasi Medis)
        Article::updateOrCreate(
            ['slug' => 'panduan-rawat-ngt-orang-tua'],
            [
                'title' => 'Panduan Merawat Orang Tua dengan NGT (Selang Makan) di Rumah',
                'category' => 'Layanan NGT',
                'read_time' => '4 Min Baca',
                'excerpt' => 'Merawat anggota keluarga yang menggunakan selang makan NGT membutuhkan ketelitian khusus. Berikut panduan langkah demi langkah menjaga higienitas dan kenyamanan.',
                'content' => "Merawat anggota keluarga yang menggunakan selang makan NGT (Nasogastric Tube) memerlukan perhatian dan ketelitian ekstra. Selang NGT berfungsi sebagai saluran asupan nutrisi dan obat-obatan langsung menuju lambung bagi pasien yang mengalami kesulitan menelan.\n\nBeberapa langkah penting yang perlu diperhatikan:\n1. Pastikan posisi kepala pasien terangkat 30-45 derajat saat pemberian makan.\n2. Lakukan bilas selang dengan air matang hangat sebelum dan sesudah makan.\n3. Pantau kebersihan kulit di sekitar area plester hidung untuk mencegah iritasi.\n4. Ganti selang NGT secara berkala sesuai instruksi tenaga medis (umumnya tiap 2-4 minggu).",
                'image_url' => 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=600&auto=format&fit=crop',
                'is_published' => true,
                'published_date' => '2026-06-25',
            ]
        );

        Article::updateOrCreate(
            ['slug' => 'khitan-modern-tanpa-jarum-suntik'],
            [
                'title' => 'Mengenal Khitan Modern Tanpa Jarum Suntik untuk Anak Anda',
                'category' => 'Khitan Homecare',
                'read_time' => '3 Min Baca',
                'excerpt' => 'Teknologi khitan modern kini semakin canggih. Pahami metode klem dan laser yang minim nyeri, cepat sembuh, dan anak bisa langsung beraktivitas tanpa perban.',
                'content' => "Metode khitan terus berkembang pesat menghadirkan kenyamanan bagi anak-anak dan ketenangan bagi para orang tua. Teknologi free-needle injection (alat suntik tanpa jarum) menyemprotkan cairan anestesi bertepatan tinggi sehingga anak tidak merasakan sakit tusukan jarum.\n\nKeunggulan khitan modern klem dan laser:\n1. Minim perdarahan dan tanpa jahitan konvensional.\n2. Proses tindakan cepat (kurang dari 15 menit).\n3. Anak bisa langsung memakai celana khitan dan beraktivitas ringan.\n4. Perawatan pasca tindakan praktis dan higienis.",
                'image_url' => 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=600&auto=format&fit=crop',
                'is_published' => true,
                'published_date' => '2026-06-14',
            ]
        );

        Article::updateOrCreate(
            ['slug' => 'kapan-hubungi-perawat-homecare'],
            [
                'title' => 'Kapan Sebaiknya Menghubungi Perawat Homecare ke Rumah?',
                'category' => 'Tips Kesehatan',
                'read_time' => '5 Min Baca',
                'excerpt' => 'Ketahui indikasi klinis kapan pasien membutuhkan pemantauan medis profesional di rumah seperti luka bedah pasca operasi, atau bantuan terapi cairan infus.',
                'content' => "Layanan homecare menjadi solusi ideal saat pasien membutuhkan tindakan medis rutin namun kesulitan untuk bepergian ke klinik atau rumah sakit.\n\nIndikasi utama memanggil perawat ke rumah:\n- Pasca rawat inap yang membutuhkan penggantian perban luka steril.\n- Pemasangan atau penggantian kateter urine dan selang NGT.\n- Terapi cairan infus dan suntik vitamin booster di rumah.\n- Pendampingan lansia tirah baring (bedridden) untuk mencegah luka dekubitus.",
                'image_url' => 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600&auto=format&fit=crop',
                'is_published' => true,
                'published_date' => '2026-06-05',
            ]
        );

        // 11. Create Branch Hubs (Wilayah Layanan Indonesia)
        Branch::updateOrCreate(
            ['city_id' => 'medan'],
            [
                'name' => 'Hub Medan',
                'island' => 'Sumatera',
                'address' => 'Jl. Lapangan Golf No. 12, Padang Bulan, Medan',
                'phone' => '+62 (61) 456-7890',
                'hours' => 'Layanan Pengiriman Perawat 24/7',
                'active_staff' => 38,
                'coord_x' => 18,
                'coord_y' => 28,
                'order' => 1,
            ]
        );

        Branch::updateOrCreate(
            ['city_id' => 'jakarta'],
            [
                'name' => 'Klinik Amelia Medica (Cakung)',
                'island' => 'Jawa',
                'address' => 'Jl. Raya Pulo Gebang No.Kel, RT.5/RW.4, Ujung Menteng, Kec. Cakung, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13960',
                'phone' => '(021) 480 9168',
                'hours' => '08:00 - 21:00 (Layanan Klinik & Siaga Medis)',
                'active_staff' => 65,
                'coord_x' => 32,
                'coord_y' => 68,
                'order' => 2,
            ]
        );

        Branch::updateOrCreate(
            ['city_id' => 'bandung'],
            [
                'name' => 'Hub Bandung',
                'island' => 'Jawa',
                'address' => 'Jl. Dago Elos No. 84, Coblong, Bandung',
                'phone' => '+62 (22) 203-1590',
                'hours' => '06:00 - 22:00 (Kunjungan Rumah)',
                'active_staff' => 54,
                'coord_x' => 38,
                'coord_y' => 72,
                'order' => 3,
            ]
        );

        Branch::updateOrCreate(
            ['city_id' => 'surabaya'],
            [
                'name' => 'Bangsal Surabaya',
                'island' => 'Jawa',
                'address' => 'Jl. Raya Darmo No. 45, Tegalsari, Surabaya',
                'phone' => '+62 (31) 567-8901',
                'hours' => 'Layanan Gawat Darurat 24/7',
                'active_staff' => 82,
                'coord_x' => 52,
                'coord_y' => 74,
                'order' => 4,
            ]
        );

        Branch::updateOrCreate(
            ['city_id' => 'bali'],
            [
                'name' => 'Hub Denpasar',
                'island' => 'Bali & Nusa Tenggara',
                'address' => 'Jl. Sunset Road No. 101, Seminyak, Badung, Bali',
                'phone' => '+62 (361) 847-5920',
                'hours' => '07:00 - 23:00 (Turis & Residen)',
                'active_staff' => 29,
                'coord_x' => 59,
                'coord_y' => 78,
                'order' => 5,
            ]
        );

        Branch::updateOrCreate(
            ['city_id' => 'makassar'],
            [
                'name' => 'Hub Makassar',
                'island' => 'Sulawesi',
                'address' => 'Jl. AP Pettarani No. 18, Rappocini, Makassar',
                'phone' => '+62 (411) 894-2300',
                'hours' => 'Layanan Keperawatan Rumah 24/7',
                'active_staff' => 41,
                'coord_x' => 68,
                'coord_y' => 50,
                'order' => 6,
            ]
        );

        // 12. Create Global Site Settings (Kontak & Konfigurasi)
        SiteSetting::updateOrCreate(
            ['key' => 'company_name'],
            [
                'value' => 'Klinik Amelia Medica',
                'label' => 'Nama Resmi Klinik / Perusahaan',
                'group' => 'general',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'site_logo'],
            [
                'value' => '/Logo-Persegi-Panjang.jpeg',
                'label' => 'Logo Utama (Landscape / Horizontal)',
                'group' => 'branding',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'site_logo_square'],
            [
                'value' => '/Logo-Persegi.jpeg',
                'label' => 'Logo Ikon (Square / Kotak)',
                'group' => 'branding',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'whatsapp_number'],
            [
                'value' => '628983854000',
                'label' => 'Nomor WhatsApp Utama',
                'group' => 'contact',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'emergency_phone'],
            [
                'value' => '628983854000',
                'label' => 'Hotline WhatsApp / Darurat',
                'group' => 'contact',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'company_phone'],
            [
                'value' => '(021) 480 9168',
                'label' => 'Nomor Telepon Kantor',
                'group' => 'contact',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'company_address'],
            [
                'value' => 'Jl. Raya Pulo Gebang No.Kel, RT.5/RW.4, Ujung Menteng, Kec. Cakung, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13960',
                'label' => 'Alamat Klinik Lengkap',
                'group' => 'general',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'google_maps_url'],
            [
                'value' => 'https://maps.app.goo.gl/hUxfCRysZnQ7wtqA9',
                'label' => 'Link Google Maps',
                'group' => 'general',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'contact_email'],
            [
                'value' => 'info@ameliamedica.com',
                'label' => 'Email Resmi Klinik',
                'group' => 'contact',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'hero_badge_text'],
            [
                'value' => 'Klinik Pratama & Layanan Medis Terpercaya',
                'label' => 'Badge Tagline Hero',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'hero_image'],
            [
                'value' => 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800&auto=format&fit=crop',
                'label' => 'Foto Header Hero',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'services_section_badge'],
            [
                'value' => 'Services',
                'label' => 'Badge Section Layanan',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'services_section_title'],
            [
                'value' => 'Our Services',
                'label' => 'Judul Section Layanan',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'services_section_description'],
            [
                'value' => 'Setiap pelayanan dirancang dengan kasih sayang dan profesionalisme. Temukan bagaimana tim medis homecare kami membantu pemulihan kesehatan keluarga Anda secara optimal dan nyaman di rumah.',
                'label' => 'Deskripsi Section Layanan',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'about_badge'],
            [
                'value' => 'Siapa Kami',
                'label' => 'Badge Tagline Siapa Kami',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'about_title'],
            [
                'value' => 'Mereka yang Telah Mempercayakan Kesehatannya Kepada Kami',
                'label' => 'Judul Section Siapa Kami',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'about_description'],
            [
                'value' => 'Klinik Amelia Medica adalah penyedia layanan medis profesional berkualitas tinggi yang berfokus pada kesehatan keluarga dan pendampingan pasien di rumah. Kami menghadirkan fasilitas klinik dan tenaga medis berkompeten demi kelancaran pemulihan kesehatan Anda.',
                'label' => 'Deskripsi Section Siapa Kami',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'about_image'],
            [
                'value' => 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=600&auto=format&fit=crop',
                'label' => 'Foto Section Siapa Kami',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'about_card_tag'],
            [
                'value' => 'Homecare Visit',
                'label' => 'Tag Card Melayang Foto Siapa Kami',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'about_card_title'],
            [
                'value' => 'Pendampingan Pasien 24 Jam Non-Stop',
                'label' => 'Judul Card Melayang Foto Siapa Kami',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'about_stat1_value'],
            [
                'value' => '30+',
                'label' => 'Angka Statistik 1',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'about_stat1_label'],
            [
                'value' => 'Layanan Medis',
                'label' => 'Label Statistik 1',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'about_stat1_desc'],
            [
                'value' => 'Program perawatan kesehatan',
                'label' => 'Keterangan Statistik 1',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'about_stat2_value'],
            [
                'value' => '100+',
                'label' => 'Angka Statistik 2',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'about_stat2_label'],
            [
                'value' => 'Tenaga Medis',
                'label' => 'Label Statistik 2',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'about_stat2_desc'],
            [
                'value' => 'Dokter & perawat profesional',
                'label' => 'Keterangan Statistik 2',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'about_stat3_value'],
            [
                'value' => '6+',
                'label' => 'Angka Statistik 3',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'about_stat3_label'],
            [
                'value' => 'Cabang Wilayah',
                'label' => 'Label Statistik 3',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'about_stat3_desc'],
            [
                'value' => 'Kota operasional aktif',
                'label' => 'Keterangan Statistik 3',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'about_benefits'],
            [
                'value' => "Perawat Tersertifikasi Kemenkes RI\nPeralatan & Obat-obatan Higienis\nKoordinasi & Rujukan Terintegrasi\nLayanan Siaga Respon Cepat",
                'label' => 'Daftar Poin Keunggulan Siapa Kami',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'problem_title'],
            [
                'value' => 'Apa anda pernah mengalami hal ini?',
                'label' => 'Judul Section Masalah',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'problem_items'],
            [
                'value' => "Ingin berobat tapi tidak punya waktu ke Rumah Sakit / Klinik?\nPernah dirawat di Rumah Sakit / Klinik tapi tidak nyaman?\nSedang sakit dan ingin segera konsultasi?\nSakit tapi sulit ke Rumah Sakit / Klinik?\nSudah beli obat tapi lama sembuh?",
                'label' => 'Daftar Masalah/Keluhan (1 per baris)',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'problem_image'],
            [
                'value' => 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=600&auto=format&fit=crop',
                'label' => 'Foto Section Masalah',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'solution_title'],
            [
                'value' => 'Kami punya solusinya!',
                'label' => 'Judul Section Solusi',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'solution_items'],
            [
                'value' => "Dapatkan layanan nyaman dan terpercaya\nKami menyediakan jasa layanan ke tempat Anda\nTenaga kesehatan yang ahli dan profesional\nFasilitas lengkap sesuai dengan kebutuhan Anda\nKonsultasi gratis sepuasnya pasca layanan\nCepat dan sigap langsung ke tempat Anda",
                'label' => 'Daftar Solusi (1 per baris)',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'solution_image'],
            [
                'value' => 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop',
                'label' => 'Foto Section Solusi',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'solution_button_text'],
            [
                'value' => 'Konsultasi Sekarang',
                'label' => 'Teks Tombol Solusi',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'team_banner_badge'],
            [
                'value' => 'Dedikasi & Pelayanan',
                'label' => 'Badge Banner Tim Medis',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'team_banner_title'],
            [
                'value' => 'Tim Medis & Staf Klinik Amelia Medica',
                'label' => 'Judul Banner Tim Medis',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'team_banner_subtitle'],
            [
                'value' => 'Satu Komitmen Untuk Kesembuhan Keluarga Anda',
                'label' => 'Subjudul Banner Tim Medis',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'team_banner_description'],
            [
                'value' => 'Seluruh dokter spesialis, bidan, perawat berlisensi, dan staf administrasi Klinik Amelia Medica berkolaborasi secara profesional dan amanah untuk mendampingi serta melayani pemulihan kesehatan pasien.',
                'label' => 'Deskripsi Banner Tim Medis',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'team_banner_image'],
            [
                'value' => 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=1200',
                'label' => 'Foto Banner Kelompok Tim Medis',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'articles_section_badge'],
            [
                'value' => 'Informasi Medis',
                'label' => 'Badge Section Artikel',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'articles_section_title'],
            [
                'value' => 'Artikel Kesehatan Terbaru',
                'label' => 'Judul Section Artikel',
                'group' => 'homepage',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'whatsapp_default_message'],
            [
                'value' => 'Halo Klinik Amelia Medica, saya ingin berkonsultasi mengenai layanan kesehatan dan perawatan.',
                'label' => 'Pesan Default WhatsApp',
                'group' => 'contact',
            ]
        );

        // 13. Create Company Profile Specific Settings
        SiteSetting::updateOrCreate(
            ['key' => 'profile_vision_badge'],
            [
                'value' => 'Tentang Kami',
                'label' => 'Badge Section Visi Misi',
                'group' => 'company_profile',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'profile_vision_title'],
            [
                'value' => 'Visi & Dedikasi Pelayanan Kami',
                'label' => 'Judul Section Visi Misi',
                'group' => 'company_profile',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'profile_vision_content'],
            [
                'value' => "Di Klinik Amelia Medica, tim tenaga medis berlisensi kami berkomitmen tinggi memberikan pelayanan kesehatan dan asuhan keperawatan berstandar klinis aman, steril, dan penuh kepedulian untuk Anda dan keluarga.\n\nKami mengintegrasikan teknologi medis modern, respon cepat tim ambulans/homecare, serta kenyamanan fasilitas klinik pratama untuk memberikan rasa tenang bagi setiap pasien.",
                'label' => 'Paragraf Visi & Dedikasi',
                'group' => 'company_profile',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'profile_vision_benefits'],
            [
                'value' => "Obat & vitamin bebas bersertifikat resmi BPOM\nPeralatan medis steril standar rumah sakit\nDokter & tenaga medis berlisensi Kemenkes aktif\nLayanan konsultasi dan tindakan medis profesional",
                'label' => 'Daftar Checklist Keunggulan Visi Misi (1 per baris)',
                'group' => 'company_profile',
            ]
        );

        SiteSetting::updateOrCreate(
            ['key' => 'profile_stat1_value'],
            ['value' => '15+', 'label' => 'Angka Statistik Pengalaman 1', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'profile_stat1_label'],
            ['value' => 'Tahun Pengalaman', 'label' => 'Label Statistik Pengalaman 1', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'profile_stat2_value'],
            ['value' => '10k+', 'label' => 'Angka Statistik Pengalaman 2', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'profile_stat2_label'],
            ['value' => 'Pasien Terawat', 'label' => 'Label Statistik Pengalaman 2', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'profile_stat3_value'],
            ['value' => '50+', 'label' => 'Angka Statistik Pengalaman 3', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'profile_stat3_label'],
            ['value' => 'Tenaga Medis Profesional', 'label' => 'Label Statistik Pengalaman 3', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'profile_stat4_value'],
            ['value' => '24/7', 'label' => 'Angka Statistik Pengalaman 4', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'profile_stat4_label'],
            ['value' => 'Layanan Siaga 24/7', 'label' => 'Label Statistik Pengalaman 4', 'group' => 'company_profile']
        );

        SiteSetting::updateOrCreate(
            ['key' => 'profile_hours_title'],
            ['value' => 'Jam Operasional Layanan', 'label' => 'Judul Card Jam Operasional', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'profile_hours_weekday_label'],
            ['value' => 'Senin - Jumat', 'label' => 'Label Hari Kerja', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'profile_hours_weekday_time'],
            ['value' => '08:00 - 21:00 WIB', 'label' => 'Jam Hari Kerja', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'profile_hours_weekend_label'],
            ['value' => 'Sabtu - Minggu', 'label' => 'Label Akhir Pekan', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'profile_hours_weekend_time'],
            ['value' => '08:00 - 20:00 WIB', 'label' => 'Jam Akhir Pekan', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'profile_hours_holiday_label'],
            ['value' => 'Hari Libur Nasional', 'label' => 'Label Hari Libur', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'profile_hours_holiday_time'],
            ['value' => 'Buka (Sesuai Jadwal Siaga)', 'label' => 'Keterangan Hari Libur', 'group' => 'company_profile']
        );

        SiteSetting::updateOrCreate(
            ['key' => 'profile_consultation_tag'],
            ['value' => 'Layanan Konsultasi & Janji Temu', 'label' => 'Tagline Box Konsultasi', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'profile_consultation_note'],
            ['value' => 'Hubungi staf dan koordinator medis kami secara cepat melalui WhatsApp resmi.', 'label' => 'Deskripsi Box Konsultasi', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'profile_consultation_cta'],
            ['value' => 'Hubungi WhatsApp Kami', 'label' => 'Teks Tombol Konsultasi WA', 'group' => 'company_profile']
        );

        SiteSetting::updateOrCreate(
            ['key' => 'facilities_badge'],
            ['value' => 'Fasilitas Kami', 'label' => 'Badge Section Fasilitas', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'facilities_title'],
            ['value' => 'Fasilitas & Galeri Klinik', 'label' => 'Judul Section Fasilitas', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'facilities_description'],
            ['value' => 'Kami menghadirkan kenyamanan klinik modern dengan standar kebersihan dan sterilisasi alat medis yang ketat.', 'label' => 'Deskripsi Section Fasilitas', 'group' => 'company_profile']
        );

        SiteSetting::updateOrCreate(
            ['key' => 'facility_1_title'],
            ['value' => 'Lobi & Resepsionis', 'label' => 'Judul Fasilitas 1', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'facility_1_desc'],
            ['value' => 'Ruang tunggu yang luas, bersih, dan berpendingin udara demi kenyamanan Anda.', 'label' => 'Deskripsi Fasilitas 1', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'facility_1_image'],
            ['value' => 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=600&auto=format&fit=crop', 'label' => 'Foto Fasilitas 1', 'group' => 'company_profile']
        );

        SiteSetting::updateOrCreate(
            ['key' => 'facility_2_title'],
            ['value' => 'Ruang Tindakan Medis', 'label' => 'Judul Fasilitas 2', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'facility_2_desc'],
            ['value' => 'Peralatan medis steril 100% berstandar tinggi untuk tindakan medis minor.', 'label' => 'Deskripsi Fasilitas 2', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'facility_2_image'],
            ['value' => 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=600&auto=format&fit=crop', 'label' => 'Foto Fasilitas 2', 'group' => 'company_profile']
        );

        SiteSetting::updateOrCreate(
            ['key' => 'facility_3_title'],
            ['value' => 'Poli Dental Estetika', 'label' => 'Judul Fasilitas 3', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'facility_3_desc'],
            ['value' => 'Dilengkapi dental unit terbaru dan sistem sterilisasi dental modern.', 'label' => 'Deskripsi Fasilitas 3', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'facility_3_image'],
            ['value' => 'https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=600&auto=format&fit=crop', 'label' => 'Foto Fasilitas 3', 'group' => 'company_profile']
        );

        SiteSetting::updateOrCreate(
            ['key' => 'facility_4_title'],
            ['value' => 'Ruang Konsultasi Privat', 'label' => 'Judul Fasilitas 4', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'facility_4_desc'],
            ['value' => 'Ruangan konsultasi yang nyaman untuk berkonsultasi secara privat dengan dokter.', 'label' => 'Deskripsi Fasilitas 4', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'facility_4_image'],
            ['value' => 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=600&auto=format&fit=crop', 'label' => 'Foto Fasilitas 4', 'group' => 'company_profile']
        );

        SiteSetting::updateOrCreate(
            ['key' => 'location_badge'],
            ['value' => 'Temukan Kami', 'label' => 'Badge Section Lokasi', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'location_title'],
            ['value' => 'Lokasi & Alamat Klinik', 'label' => 'Judul Section Lokasi', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'location_description'],
            ['value' => 'Lokasi Klinik Amelia Medica berada di posisi strategis untuk memudahkan akses pelayanan kesehatan bagi seluruh masyarakat.', 'label' => 'Deskripsi Section Lokasi', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'google_maps_embed_url'],
            ['value' => 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.9248!3d-6.1947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTEnNDAuOSJTIDEwNsKwNTUnMjkuMyJF!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid', 'label' => 'Google Maps Embed Iframe URL', 'group' => 'company_profile']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'clinic_parking_note'],
            ['value' => 'Tersedia Area Parkir Nyaman & Gratis', 'label' => 'Keterangan Parkir & Layanan', 'group' => 'company_profile']
        );
    }
}

