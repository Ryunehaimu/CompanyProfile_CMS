<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ProductController extends Controller
{
    /**
     * Display a listing of the products.
     *
     * @return JsonResponse
     */
    public function index(): JsonResponse
    {
        $products = Product::orderBy('created_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'data' => $products
        ]);
    }

    /**
     * Helper to clean, trim, and ensure protocol for outbound URLs
     */
    private function sanitizeUrl(?string $url): ?string
    {
        if ($url === null) {
            return null;
        }
        $url = trim($url);
        if ($url === '') {
            return null;
        }
        if (!preg_match('/^https?:\/\//i', $url)) {
            $url = 'https://' . $url;
        }
        return $url;
    }

    /**
     * Store a newly created product in storage.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:products,slug',
            'description' => 'nullable|string',
            'image_url' => 'nullable|string|max:5000',
            'tokopedia_url' => 'nullable|string|max:5000',
            'shopee_url' => 'nullable|string|max:5000',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string|max:500',
            'price' => 'nullable|string|max:255',
            'category' => 'nullable|string|max:255',
            'stock_status' => 'nullable|string|max:255',
            'publish_portal' => 'nullable|boolean',
        ], [
            'name.required' => 'Nama produk wajib diisi.',
            'slug.required' => 'Slug produk wajib diisi.',
            'slug.unique' => 'Slug ini sudah dipakai produk lain.',
        ]);

        $validated['tokopedia_url'] = $this->sanitizeUrl($validated['tokopedia_url'] ?? null);
        $validated['shopee_url'] = $this->sanitizeUrl($validated['shopee_url'] ?? null);

        $product = Product::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Product created successfully.',
            'data' => $product
        ], 201);
    }

    /**
     * Display the specified product.
     *
     * @param int $id
     * @return JsonResponse
     */
    public function show(int $id): JsonResponse
    {
        $product = Product::find($id);

        if (!$product) {
            return response()->json([
                'success' => false,
                'message' => 'Product not found.'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $product
        ]);
    }

    /**
     * Update the specified product in storage.
     *
     * @param Request $request
     * @param int $id
     * @return JsonResponse
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $product = Product::find($id);

        if (!$product) {
            return response()->json([
                'success' => false,
                'message' => 'Product not found.'
            ], 404);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => [
                'required',
                'string',
                'max:255',
                Rule::unique('products')->ignore($product->id),
            ],
            'description' => 'nullable|string',
            'image_url' => 'nullable|string|max:5000',
            'tokopedia_url' => 'nullable|string|max:5000',
            'shopee_url' => 'nullable|string|max:5000',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string|max:500',
            'price' => 'nullable|string|max:255',
            'category' => 'nullable|string|max:255',
            'stock_status' => 'nullable|string|max:255',
            'publish_portal' => 'nullable|boolean',
        ], [
            'name.required' => 'Nama produk wajib diisi.',
            'slug.required' => 'Slug produk wajib diisi.',
            'slug.unique' => 'Slug ini sudah dipakai produk lain.',
        ]);

        $validated['tokopedia_url'] = $this->sanitizeUrl($validated['tokopedia_url'] ?? null);
        $validated['shopee_url'] = $this->sanitizeUrl($validated['shopee_url'] ?? null);

        $product->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Product updated successfully.',
            'data' => $product
        ]);
    }

    /**
     * Remove the specified product from storage.
     *
     * @param int $id
     * @return JsonResponse
     */
    public function destroy(int $id): JsonResponse
    {
        $product = Product::find($id);

        if (!$product) {
            return response()->json([
                'success' => false,
                'message' => 'Product not found.'
            ], 404);
        }

        $product->delete();

        return response()->json([
            'success' => true,
            'message' => 'Product deleted successfully.'
        ]);
    }
}
