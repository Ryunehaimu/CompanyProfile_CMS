<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\PromoBanner;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PromoBannerController extends Controller
{
    public function index(): JsonResponse
    {
        $banners = PromoBanner::with('service:id,name,slug')->orderBy('created_at', 'desc')->get();
        return response()->json([
            'success' => true,
            'data' => $banners
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'price' => 'required|string|max:255',
            'original_price' => 'nullable|string|max:255',
            'badge' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'benefits' => 'nullable|array',
            'gradient' => 'nullable|string|max:255',
            'icon' => 'nullable|string|max:255',
            'button_text' => 'nullable|string|max:255',
            'image_url' => 'nullable|string|max:1000',
            'service_id' => 'nullable|exists:services,id',
        ]);

        $banner = PromoBanner::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Promo banner created successfully.',
            'data' => $banner
        ], 201);
    }

    public function show(int $id): JsonResponse
    {
        $banner = PromoBanner::find($id);

        if (!$banner) {
            return response()->json([
                'success' => false,
                'message' => 'Promo banner not found.'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $banner
        ]);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $banner = PromoBanner::find($id);

        if (!$banner) {
            return response()->json([
                'success' => false,
                'message' => 'Promo banner not found.'
            ], 404);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'price' => 'required|string|max:255',
            'original_price' => 'nullable|string|max:255',
            'badge' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'benefits' => 'nullable|array',
            'gradient' => 'nullable|string|max:255',
            'icon' => 'nullable|string|max:255',
            'button_text' => 'nullable|string|max:255',
            'image_url' => 'nullable|string|max:1000',
            'service_id' => 'nullable|exists:services,id',
        ]);

        $banner->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Promo banner updated successfully.',
            'data' => $banner
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $banner = PromoBanner::find($id);

        if (!$banner) {
            return response()->json([
                'success' => false,
                'message' => 'Promo banner not found.'
            ], 404);
        }

        $banner->delete();

        return response()->json([
            'success' => true,
            'message' => 'Promo banner deleted successfully.'
        ]);
    }
}
