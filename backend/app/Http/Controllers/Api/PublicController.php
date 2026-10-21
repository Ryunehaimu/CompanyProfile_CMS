<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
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
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicController extends Controller
{
    /**
     * Get a specific page by its slug.
     *
     * @param string $slug
     * @return JsonResponse
     */
    public function getPage(string $slug): JsonResponse
    {
        $page = Page::where('slug', $slug)->first();

        if (!$page) {
            return response()->json([
                'success' => false,
                'message' => 'Page not found.'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $page
        ]);
    }

    /**
     * Get a list of all products.
     *
     * @return JsonResponse
     */
    public function getProducts(): JsonResponse
    {
        $products = Product::orderBy('created_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'data' => $products
        ]);
    }

    /**
     * Get a list of all product categories with product counts.
     *
     * @return JsonResponse
     */
    public function getProductCategories(): JsonResponse
    {
        $categories = ProductCategory::orderBy('name', 'asc')->get();

        $categoriesWithCounts = $categories->map(function ($cat) {
            $count = Product::where('category', $cat->name)
                ->orWhere('category', $cat->slug)
                ->orWhereRaw('LOWER(category) = ?', [strtolower($cat->name)])
                ->count();

            $catArray = $cat->toArray();
            $catArray['products_count'] = $count;
            return $catArray;
        });

        return response()->json([
            'success' => true,
            'data' => $categoriesWithCounts
        ]);
    }

    /**
     * Get a list of all navigations, sorted by order.
     *
     * @return JsonResponse
     */
    public function getNavigations(): JsonResponse
    {
        $navigations = Navigation::orderBy('order', 'asc')->get();

        return response()->json([
            'success' => true,
            'data' => $navigations
        ]);
    }

    /**
     * Get a list of all clinical services.
     *
     * @return JsonResponse
     */
    public function getServices(): JsonResponse
    {
        $services = Service::with('testimonials')->get();

        return response()->json([
            'success' => true,
            'data' => $services
        ]);
    }

    /**
     * Get a list of all certified doctors.
     *
     * @return JsonResponse
     */
    public function getDoctors(): JsonResponse
    {
        $doctors = Doctor::all();

        return response()->json([
            'success' => true,
            'data' => $doctors
        ]);
    }

    /**
     * Get all promo banners.
     */
    public function getPromoBanners(): JsonResponse
    {
        $banners = PromoBanner::with('service:id,name,slug')->get();
        return response()->json([
            'success' => true,
            'data' => $banners
        ]);
    }

    /**
     * Get all testimonials.
     */
    public function getTestimonials(): JsonResponse
    {
        $testimonials = Testimonial::all();
        return response()->json([
            'success' => true,
            'data' => $testimonials
        ]);
    }

    /**
     * Get FAQs by page slug.
     */
    public function getFaqs(Request $request): JsonResponse
    {
        $pageSlug = $request->query('page_slug', 'services');
        $faqs = Faq::where('page_slug', $pageSlug)
            ->orWhereNull('page_slug')
            ->orWhere('page_slug', '')
            ->orWhere('page_slug', 'services')
            ->orderBy('order', 'asc')
            ->get();
        return response()->json([
            'success' => true,
            'data' => $faqs
        ]);
    }

    /**
     * Get published health articles.
     */
    public function getArticles(Request $request): JsonResponse
    {
        $articles = Article::where('is_published', true)->orderBy('id', 'desc')->get();
        return response()->json([
            'success' => true,
            'data' => $articles
        ]);
    }

    /**
     * Get single article by slug.
     */
    public function getArticle(string $slug): JsonResponse
    {
        $article = Article::where('slug', $slug)->where('is_published', true)->first();
        if (!$article) {
            return response()->json([
                'success' => false,
                'message' => 'Article not found.'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $article
        ]);
    }

    /**
     * Get all operational branch hubs.
     */
    public function getBranches(): JsonResponse
    {
        $branches = Branch::orderBy('order', 'asc')->orderBy('id', 'asc')->get();
        return response()->json([
            'success' => true,
            'data' => $branches
        ]);
    }

    /**
     * Get all site settings.
     */
    public function getSettings(): JsonResponse
    {
        $settings = SiteSetting::all();
        $formatted = [];
        foreach ($settings as $setting) {
            $formatted[$setting->key] = $setting->value;
        }

        return response()->json([
            'success' => true,
            'data' => $settings,
            'keyValue' => $formatted
        ]);
    }
}


