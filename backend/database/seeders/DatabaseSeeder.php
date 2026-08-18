<?php

namespace Database\Seeders;

use App\Models\Page;
use App\Models\Product;
use App\Models\Service;
use App\Models\Doctor;
use App\Models\Navigation;
use App\Models\PromoBanner;
use App\Models\Testimonial;
use App\Models\Faq;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Create Dynamic Pages
        Page::updateOrCreate(
            ['slug' => 'company-profile'],
            [
                'title' => 'Salam Homecare - Layanan Medis & Homecare Terpercaya',
                'content' => "Salam Homecare menghadirkan layanan kesehatan klinis dan homecare berkualitas tinggi langsung ke tempat Anda. Kami didukung oleh tim dokter berpengalaman, perawat dan bidan berlisensi resmi Kemenkes RI.\n\nDengan 8 layanan spesialis terpadu mulai dari Poli Umum, Rumah Khitan, Poli Gigi, Homecare Gardenia, Perawatan Luka, Pelayanan Ibu & Anak, Beauty Clinic, hingga Physio & Pain Clinic, kami berkomitmen memberikan perawatan medis yang steril, aman, dan nyaman untuk seluruh keluarga.",
                'meta_title' => 'Profil Perusahaan | Salam Homecare',
                'meta_description' => 'Profil Salam Homecare, penyedia layanan medis dan perawatan kesehatan terpadu di rumah dengan tenaga medis berlisensi dan fasilitas higienis.',
            ]
        );

        Page::updateOrCreate(
            ['slug' => 'services'],
            [
                'title' => 'Layanan Medis & Perawatan Kesehatan Terpadu',
                'content' => "Kami menyediakan 8 layanan kesehatan komprehensif dan terpercaya:\n\n1. **Poli Umum**: Pemeriksaan kesehatan umum, konsultasi medis primer, dan skrining awal.\n2. **Rumah Khitan**: Khitan modern anak dan dewasa metode klem & laser minim nyeri dan steril.\n3. **Poli Gigi**: Perawatan gigi dan mulut lengkap seperti scaling, tambal gigi, dan cabut gigi.\n4. **Homecare Gardenia**: Perawatan kesehatan intensif, pendampingan lansia, dan pasca rawat inap di rumah.\n5. **Perawatan Luka**: Spesialis perawatan luka diabetes (gangren), luka bakar, dan luka pasca bedah modern dressing.\n6. **Pelayanan Ibu dan Anak**: Pemeriksaan kehamilan, imunisasi, konsultasi laktasi, dan baby spa.\n7. **Beauty Clinic**: Perawatan estetika wajah premium seperti facial glowing, peeling, dan microneedling.\n8. **Physio and Pain Clinic**: Fisioterapi, terapi cedera olahraga, dan penanganan nyeri sendi kronis.",
                'meta_title' => 'Layanan Kesehatan & Homecare Medis | Salam Homecare',
                'meta_description' => 'Jelajahi 8 layanan medis unggulan: Poli Umum, Rumah Khitan, Poli Gigi, Homecare Gardenia, Perawatan Luka, Pelayanan Ibu dan Anak, Beauty Clinic, serta Physio and Pain Clinic.',
            ]
        );

        Page::updateOrCreate(
            ['slug' => 'products'],
            [
                'title' => 'Over-the-Counter Products',
                'content' => 'Browse our carefully curated selection of safe, reliable, and clinically approved over-the-counter medications and health supplements. Available for immediate purchase.',
                'meta_title' => 'Over-the-Counter Products | HealthLine Pro Pharmacy',
                'meta_description' => 'Browse our carefully curated selection of safe, reliable, and clinically approved over-the-counter medications and health supplements.',
            ]
        );

        Page::updateOrCreate(
            ['slug' => 'home'],
            [
                'title' => 'Salam Homecare Layanan Perawatan Kesehatan di Rumah',
                'content' => 'Menghadirkan kenyamanan klinik langsung ke dalam rumah Anda. Didukung oleh perawat bersertifikasi, steril, aman, dan siaga 24 jam melayani kebutuhan Anda.',
                'meta_title' => 'Salam Homecare | Layanan Perawatan Kesehatan Premium di Rumah',
                'meta_description' => 'Layanan homecare medis terlengkap dan terpercaya. Poli Umum, Rumah Khitan, Poli Gigi, Homecare Gardenia, Perawatan Luka, Pelayanan Ibu & Anak, Beauty Clinic, dan Physio & Pain Clinic.',
                'company_name' => 'Salam Homecare',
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
                'meta_title' => 'Buy Ibuprofen 400mg Online | HealthLine Pharmacy',
                'meta_description' => 'Get fast relief from headaches, toothaches, muscle pain, and fever with Ibuprofen 400mg tablets from HealthLine Pro.',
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
                'meta_title' => 'Non-Drowsy Cough Suppressant Syrup - HealthLine Pro',
                'meta_description' => 'Soothe dry and tickly coughs with our premium non-drowsy cough syrup. Provides long-lasting throat comfort.',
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
                'meta_title' => 'Vitamin C 1000mg Daily Supplements | HealthLine Pro',
                'meta_description' => 'Boost your immune system and overall energy levels with high-potency Vitamin C 1000mg tablets from HealthLine Pharmacy.',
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
                'meta_title' => 'Premium Omega-3 Fish Oil Capsules - HealthLine Pro',
                'meta_description' => 'Support your heart, brain, and joint health with molecularly distilled, mercury-free Omega-3 Fish Oil capsules.',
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
                'meta_title' => 'Paracetamol 500mg Pain Reliever | HealthLine Pro',
                'meta_description' => 'Relieve pain and reduce fever gently with standard Paracetamol 500mg tablets, stomach-friendly pain relief.',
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
                'meta_title' => 'Fast-Acting Nasal Decongestant Spray - HealthLine Pro',
                'meta_description' => 'Clear blocked nose and breathe easily in seconds with our fast decongestant nasal spray. Up to 12 hours relief.',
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
                'equipments' => 'Tensimeter Digital, Stetoskop Littmann, Termometer Inframerah, Alat Cek Gula Darah & Kolesterol',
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
                'equipments' => 'Klem Khitan Sekali Pakai, Generator Laser Cutter, Alat Suntik Tanpa Jarum (Free-needle Injector), Set Sterilisasi Medis',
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
                'equipments' => 'Dental Unit Chair, Scaler Gigi Ultrasonik, Light Curing Unit, Set Eksplorasi Gigi Steril',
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
                'equipments' => 'Tabung Oksigen Portable, Kasur Dekubitus Anti-Luka, Nebulizer Compressor, Pulse Oximeter',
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
                'equipments' => 'Set Ganti Perban Steril, Balutan Modern Dressing (Hydrocolloid/Alginate), Cairan Pencuci Luka Khusus, Wound Gel Salep',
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
                'equipments' => 'Timbangan Bayi Digital, Alat Ukur Tinggi Badan Anak, Set Vaksin Cold-chain, Minyak Pijat Bayi Alami',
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
                'equipments' => 'Mesin Facial Microdermabrasi, Alat Microneedle Derma Pen, Lampu PDT Estetika, Set Peeling Wajah',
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
                'equipments' => 'Alat Terapi Infrared (IRR), Mesin TENS (Transcutaneous Electrical Nerve Stimulation), Ultrasound Therapy, Bola & Karet Latihan Fisioterapi',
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
                'content' => 'Perawatan luka gangren diabetes ibu saya ditangani dengan sangat ahli oleh perawat Salam Homecare. Dengan balutan modern dressing, luka yang awalnya parah berangsur-angsur mengecil dan membaik.',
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
    }
}
