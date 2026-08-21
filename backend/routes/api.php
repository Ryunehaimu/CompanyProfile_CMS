<?php

use App\Http\Controllers\Api\PublicController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\Admin\PageController as AdminPageController;
use App\Http\Controllers\Api\Admin\ProductController as AdminProductController;
use App\Http\Controllers\Api\Admin\ProductCategoryController as AdminProductCategoryController;
use App\Http\Controllers\Api\Admin\NavigationController as AdminNavigationController;
use App\Http\Controllers\Api\Admin\ServiceController as AdminServiceController;
use App\Http\Controllers\Api\Admin\DoctorController as AdminDoctorController;
use App\Http\Controllers\Api\Admin\PromoBannerController as AdminPromoBannerController;
use App\Http\Controllers\Api\Admin\TestimonialController as AdminTestimonialController;
use App\Http\Controllers\Api\Admin\FaqController as AdminFaqController;
use App\Http\Controllers\Api\Admin\ArticleController as AdminArticleController;
use App\Http\Controllers\Api\Admin\BranchController as AdminBranchController;
use App\Http\Controllers\Api\Admin\SiteSettingController as AdminSiteSettingController;
use App\Http\Controllers\Api\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Api\Admin\MediaUploadController as AdminMediaUploadController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group.
|
*/

// ==========================================
// Public API Endpoints
// ==========================================
Route::get('/pages/{slug}', [PublicController::class, 'getPage']);
Route::get('/products', [PublicController::class, 'getProducts']);
Route::get('/product-categories', [PublicController::class, 'getProductCategories']);
Route::get('/navigations', [PublicController::class, 'getNavigations']);
Route::get('/services', [PublicController::class, 'getServices']);
Route::get('/doctors', [PublicController::class, 'getDoctors']);
Route::get('/promo-banners', [PublicController::class, 'getPromoBanners']);
Route::get('/testimonials', [PublicController::class, 'getTestimonials']);
Route::get('/faqs', [PublicController::class, 'getFaqs']);
Route::get('/articles', [PublicController::class, 'getArticles']);
Route::get('/articles/{slug}', [PublicController::class, 'getArticle']);
Route::get('/branches', [PublicController::class, 'getBranches']);
Route::get('/settings', [PublicController::class, 'getSettings']);
Route::post('/login', [AuthController::class, 'login']);

// ==========================================
// Protected CMS API Endpoints (Admin JWT)
// ==========================================
Route::middleware('jwt.auth')->prefix('admin')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::post('/extend-session', [AuthController::class, 'extendSession']);
    Route::get('/me', [AuthController::class, 'me']);
    
    // File & Media Upload (PNG, JPG, WEBP max 10MB)
    Route::post('/upload', [AdminMediaUploadController::class, 'upload']);
    
    // Dashboard Stats & Health
    Route::get('/dashboard/stats', [AdminDashboardController::class, 'stats']);
    
    // Page CRUD
    Route::apiResource('pages', AdminPageController::class);
    
    // Product CRUD
    Route::apiResource('products', AdminProductController::class);

    // Product Category CRUD
    Route::apiResource('product-categories', AdminProductCategoryController::class);

    // Navigation CRUD
    Route::apiResource('navigations', AdminNavigationController::class);

    // Service CRUD
    Route::apiResource('services', AdminServiceController::class);

    // Doctor CRUD
    Route::apiResource('doctors', AdminDoctorController::class);

    // Promo Banner CRUD
    Route::apiResource('promo-banners', AdminPromoBannerController::class);

    // Testimonial CRUD
    Route::apiResource('testimonials', AdminTestimonialController::class);

    // FAQ CRUD
    Route::apiResource('faqs', AdminFaqController::class);

    // Article CRUD
    Route::apiResource('articles', AdminArticleController::class);

    // Branch Hub CRUD
    Route::apiResource('branches', AdminBranchController::class);

    // Site Settings CRUD
    Route::post('settings/bulk', [AdminSiteSettingController::class, 'updateBulk']);
    Route::apiResource('settings', AdminSiteSettingController::class);
});
