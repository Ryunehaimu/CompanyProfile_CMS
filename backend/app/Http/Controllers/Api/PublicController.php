<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Page;
use App\Models\Product;
use App\Models\Service;
use App\Models\Doctor;
use App\Models\Navigation;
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
        $services = Service::all();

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
}

