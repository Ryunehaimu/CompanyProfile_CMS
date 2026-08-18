<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Branch;
use App\Models\Doctor;
use App\Models\Faq;
use App\Models\Navigation;
use App\Models\Page;
use App\Models\Product;
use App\Models\PromoBanner;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Throwable;

class DashboardController extends Controller
{
    /**
     * Get aggregated statistics, recent activities, and system diagnostics for Admin Dashboard.
     *
     * @return JsonResponse
     */
    public function stats(): JsonResponse
    {
        // 1. Model Counts & Aggregations
        $pagesCount = Page::count();
        $productsCount = Product::count();
        $publishedProductsCount = Product::where('stock_status', 'Tersedia')->count();
        $servicesCount = Service::count();
        $doctorsCount = Doctor::count();
        $promoBannersCount = PromoBanner::count();
        $testimonialsCount = Testimonial::count();
        $avgRating = Testimonial::avg('rating') ? round((float) Testimonial::avg('rating'), 1) : 5.0;
        $faqsCount = Faq::count();
        $navigationsCount = Navigation::count();
        $articlesCount = Article::count();
        $branchesCount = Branch::count();
        $settingsCount = SiteSetting::count();

        // 2. Recent Updated Records
        $recentPages = Page::select('id', 'title', 'slug', 'updated_at')
            ->orderBy('updated_at', 'desc')
            ->limit(4)
            ->get();

        $recentProducts = Product::select('id', 'name', 'price', 'stock_status', 'updated_at')
            ->orderBy('updated_at', 'desc')
            ->limit(4)
            ->get();

        $recentServices = Service::select('id', 'name', 'slug', 'updated_at')
            ->orderBy('updated_at', 'desc')
            ->limit(4)
            ->get();

        $recentTestimonials = Testimonial::select('id', 'name', 'rating', 'role', 'updated_at')
            ->orderBy('updated_at', 'desc')
            ->limit(4)
            ->get();

        // 3. Database & System Health Diagnostics
        $dbStatus = 'Disconnected';
        $dbDriver = config('database.default', 'mysql');
        $dbName = config("database.connections.{$dbDriver}.database", 'cms_company_profile');

        try {
            DB::connection()->getPdo();
            $dbStatus = 'Connected';
        } catch (Throwable $e) {
            $dbStatus = 'Error: ' . $e->getMessage();
        }

        return response()->json([
            'success' => true,
            'data' => [
                'counts' => [
                    'pages' => $pagesCount,
                    'products' => $productsCount,
                    'published_products' => $publishedProductsCount,
                    'services' => $servicesCount,
                    'doctors' => $doctorsCount,
                    'promo_banners' => $promoBannersCount,
                    'testimonials' => $testimonialsCount,
                    'average_rating' => $avgRating,
                    'faqs' => $faqsCount,
                    'navigations' => $navigationsCount,
                    'articles' => $articlesCount,
                    'branches' => $branchesCount,
                    'settings' => $settingsCount,
                ],
                'recent' => [
                    'pages' => $recentPages,
                    'products' => $recentProducts,
                    'services' => $recentServices,
                    'testimonials' => $recentTestimonials,
                ],
                'system' => [
                    'db_driver' => strtoupper($dbDriver),
                    'db_database' => $dbName,
                    'db_status' => $dbStatus,
                    'php_version' => 'PHP ' . PHP_VERSION,
                    'laravel_version' => 'Laravel ' . app()->version(),
                    'environment' => strtoupper(config('app.env', 'production')),
                    'server_time' => now()->toIso8601String(),
                    'jwt_auth' => 'HMAC-SHA256 (RFC 7519) Active',
                ]
            ]
        ]);
    }
}
