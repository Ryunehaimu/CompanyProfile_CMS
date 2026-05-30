<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Page;
use App\Models\Product;
use App\Models\Service;
use App\Models\Doctor;
use App\Models\Navigation;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Create Default Admin User
        User::updateOrCreate(
            ['email' => 'admin@cms.com'],
            [
                'name' => 'Admin HealthLine',
                'password' => Hash::make('password'),
            ]
        );

        // 2. Create Dynamic HealthLine Pages
        Page::updateOrCreate(
            ['slug' => 'company-profile'],
            [
                'title' => 'Advanced Medical Services & Specialized Professionals',
                'content' => "Providing state-of-the-art clinical clarity and compassionate care. Explore our range of specialized departments and book a consultation with our leading doctors.\n\nAt HealthLine Pro, our team of board-certified specialists is dedicated to providing the highest standard of clinical excellence. We pair top-tier medical expertise with modern, secure digital health records.",
                'meta_title' => 'Advanced Medical Services & Doctors | HealthLine Pro',
                'meta_description' => 'Meet our team of board-certified clinical specialists and book consultation appointments in Cardiology, Laboratory, Radiology, and Pediatrics.',
            ]
        );

        Page::updateOrCreate(
            ['slug' => 'services'],
            [
                'title' => 'Our Specialized Medical Care Departments',
                'content' => "We offer comprehensive full-scale medical services across multiple specialties:\n\n1. **Cardiology**: Complete heart care including diagnostic imaging, preventative screenings, and advanced therapeutic interventions.\n2. **Laboratory**: State-of-the-art diagnostic testing with rapid turnaround times, ensuring accurate clinical clarity for optimal treatment planning.\n3. **Radiology**: Advanced imaging services including MRI, CT scans, and digital X-rays, providing detailed physiological insights.\n4. **Pediatrics**: Dedicated medical care for infants, children, and adolescents in a comforting environment designed to reduce anxiety.",
                'meta_title' => 'Clinical Specialties & Lab Diagnostic Services - HealthLine Pro',
                'meta_description' => 'Explore HealthLine Pro clinical services: advanced diagnostic cardiology, pathology lab screenings, high-definition radiology, and pediatric wellness.',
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
                'title' => 'Advanced Medical Services & Specialized Professionals',
                'content' => 'Providing state-of-the-art clinical clarity and compassionate care. Explore our range of specialized departments and book a consultation with our leading doctors.',
                'meta_title' => 'HealthLine Pro | Advanced Medical Clinic & Pharmacy',
                'meta_description' => 'Providing state-of-the-art clinical clarity and compassionate care. Explore specialized departments and book a consultation with our leading doctors.',
                'company_name' => 'HealthLine Pro',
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
                'meta_title' => 'Fast-Acting Nasal Decongestant Spray - HealthLine Pro',
                'meta_description' => 'Clear blocked nose and breathe easily in seconds with our fast decongestant nasal spray. Up to 12 hours relief.',
            ]
        );

        // 4. Create Clinical Services (Image 2)
        Service::updateOrCreate(
            ['slug' => 'cardiology'],
            [
                'name' => 'Cardiology',
                'description' => 'Comprehensive heart care including diagnostic imaging, preventative screenings, and advanced therapeutic interventions for optimal cardiovascular health.',
                'icon' => 'Heart',
                'is_wide' => false,
                'image_url' => 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop',
                'equipments' => 'High-definition 12-lead ECG Monitor, Color Doppler Echocardiography Scanner, Treadmill Cardiac Stress Testing System, Continuous Holter ECG Recorder',
            ]
        );

        Service::updateOrCreate(
            ['slug' => 'laboratory'],
            [
                'name' => 'Laboratory',
                'description' => 'State-of-the-art diagnostic testing with rapid turnaround times, ensuring accurate clinical clarity for optimal treatment planning.',
                'icon' => 'Beaker',
                'is_wide' => false,
                'image_url' => 'https://images.unsplash.com/photo-1579154204601-01588f35116f?q=80&w=800&auto=format&fit=crop',
                'equipments' => 'Fully Automated Pathology Blood Analyzer, Real-time Molecular PCR Diagnostic System, High-speed Precision Micro-centrifuges, Sterile Biosafety Flow Hoods',
            ]
        );

        Service::updateOrCreate(
            ['slug' => 'radiology'],
            [
                'name' => 'Radiology',
                'description' => 'Advanced imaging services including MRI, CT scans, and digital X-rays, providing detailed physiological insights with minimal radiation exposure.',
                'icon' => 'Shield',
                'is_wide' => false,
                'image_url' => 'https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=800&auto=format&fit=crop',
                'equipments' => 'High-field Magnetic Resonance Imaging (MRI), 64-slice Ultra-fast Computed Tomography (CT), Digital Radiographic Scanning Console, Low-radiation Dental OPG X-ray',
            ]
        );

        Service::updateOrCreate(
            ['slug' => 'pediatrics'],
            [
                'name' => 'Pediatrics',
                'description' => 'Dedicated medical care for infants, children, and adolescents in a comforting environment designed to reduce anxiety and promote lifelong wellness.',
                'icon' => 'Stethoscope',
                'is_wide' => false,
                'image_url' => 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800&auto=format&fit=crop',
                'equipments' => 'Warm Newborn Incubator Station, Neonatal Phototherapy Blue Light Box, Non-contact Digital Pediatric Scopes, Child-friendly Vital Signs Monitor',
            ]
        );

        Service::updateOrCreate(
            ['slug' => 'general-practice'],
            [
                'name' => 'General Practice & Preventative Care',
                'description' => 'Routine check-ups, immunizations, and chronic disease management. Our primary care physicians act as your central hub for long-term health and wellness coordination.',
                'icon' => 'Layers',
                'is_wide' => true,
                'image_url' => 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop',
                'equipments' => 'Automated Patient Vital Signs Hub, Digital Otoscope & Ophthalmoscope, Portable Point-of-Care Blood Testing, Precision Audiometric Screening System',
            ]
        );

        Service::updateOrCreate(
            ['slug' => 'dermatology'],
            [
                'name' => 'Dermatology',
                'description' => 'Expert clinical skin care treatments including acne therapies, detailed screenings, and advanced diagnostics for long-term cutaneous health.',
                'icon' => 'Shield',
                'is_wide' => false,
                'image_url' => 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?q=80&w=800&auto=format&fit=crop',
                'equipments' => 'High-resolution Video Dermatoscope, Precision Cryotherapy Nitrogen Gun, Targeted Narrowband UVB Phototherapy Cabinet, Minor Skin Surgery Laser System',
            ]
        );

        Service::updateOrCreate(
            ['slug' => 'ophthalmology'],
            [
                'name' => 'Ophthalmology',
                'description' => 'Comprehensive eye care treatments including high-precision vision checkups, advanced pathology diagnostic testing, and customized optical treatments.',
                'icon' => 'Shield',
                'is_wide' => false,
                'image_url' => 'https://images.unsplash.com/photo-1579684389782-64d84b5e901a?q=80&w=800&auto=format&fit=crop',
                'equipments' => 'Automated Slit Lamp Biomicroscope, Non-contact Air Puff Tonometer, High-resolution Retinal Fundus Camera, Digital Visual Field Analyzer',
            ]
        );

        Service::updateOrCreate(
            ['slug' => 'orthopedics'],
            [
                'name' => 'Orthopedics & Joint Care',
                'description' => 'Specialized joint, bone, and spinal muscle care designed to restore maximum physiological mobility and eliminate chronic pain.',
                'icon' => 'Layers',
                'is_wide' => false,
                'image_url' => 'https://images.unsplash.com/photo-1582750433449-6490e28c9f78?q=80&w=800&auto=format&fit=crop',
                'equipments' => 'High-frequency Joint Ultrasound Scanner, Shockwave Joint Therapy Machine, Precision Orthopedic Fracture Splints, Dynamic Muscle Rehabilitation Rack',
            ]
        );

        // 5. Create Certified Doctor Specialists (Image 2)
        Doctor::updateOrCreate(
            ['name' => 'Dr. Sarah Jenkins'],
            [
                'specialty' => 'Cardiology',
                'rating' => 4.8,
                'reviews' => 120,
                'availability' => "Mon, Wed, Fri\n09:00 AM - 04:30 PM",
                'avatar' => 'https://images.unsplash.com/photo-1594824813573-246434e3b96f?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. Michael Chen'],
            [
                'specialty' => 'Pediatrics',
                'rating' => 5.0,
                'reviews' => 85,
                'availability' => "Tue, Thu, Sat\n10:00 AM - 05:00 PM",
                'avatar' => 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. Elena Rodriguez'],
            [
                'specialty' => 'Radiology',
                'rating' => 4.2,
                'reviews' => 60,
                'availability' => "Mon - Thu\n08:00 AM - 02:00 PM",
                'avatar' => 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. James Wilson'],
            [
                'specialty' => 'General Practice',
                'rating' => 4.9,
                'reviews' => 210,
                'availability' => "Weekdays\n09:00 AM - 05:00 PM",
                'avatar' => 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. David Miller'],
            [
                'specialty' => 'Oncology',
                'rating' => 4.9,
                'reviews' => 110,
                'availability' => "Weekdays\n09:00 AM - 04:00 PM",
                'avatar' => 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. Lisa Warren'],
            [
                'specialty' => 'Dermatology',
                'rating' => 4.7,
                'reviews' => 95,
                'availability' => "Mon, Tue, Thu\n10:00 AM - 06:00 PM",
                'avatar' => 'https://images.unsplash.com/photo-1591604021695-0c69b7c05981?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. Kevin Patterson'],
            [
                'specialty' => 'Neurology',
                'rating' => 4.8,
                'reviews' => 80,
                'availability' => "Tue, Wed, Fri\n01:00 PM - 05:00 PM",
                'avatar' => 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. Amanda Ross'],
            [
                'specialty' => 'Gynecology',
                'rating' => 5.0,
                'reviews' => 140,
                'availability' => "Mon, Wed, Sat\n08:00 AM - 01:00 PM",
                'avatar' => 'https://images.unsplash.com/photo-1579684389782-64d84b5e901a?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. Robert Chen'],
            [
                'specialty' => 'Orthopedics',
                'rating' => 4.6,
                'reviews' => 75,
                'availability' => "Wed, Thu\n09:00 AM - 03:00 PM",
                'avatar' => 'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. Sophia Martinez'],
            [
                'specialty' => 'Endocrinology',
                'rating' => 4.9,
                'reviews' => 90,
                'availability' => "Tue, Fri\n10:00 AM - 04:00 PM",
                'avatar' => 'https://images.unsplash.com/photo-1618498082410-b4aa22193b38?q=80&w=200&auto=format&fit=crop',
            ]
        );

        Doctor::updateOrCreate(
            ['name' => 'Dr. Jonathan Vance'],
            [
                'specialty' => 'Ophthalmology',
                'rating' => 4.8,
                'reviews' => 105,
                'availability' => "Weekdays\n08:30 AM - 04:30 PM",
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
    }
}

