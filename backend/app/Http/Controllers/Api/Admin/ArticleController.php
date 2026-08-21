<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ArticleController extends Controller
{
    /**
     * Display a listing of the articles.
     *
     * @return JsonResponse
     */
    public function index(): JsonResponse
    {
        $articles = Article::orderBy('id', 'desc')->get();
        return response()->json([
            'success' => true,
            'data' => $articles
        ]);
    }

    /**
     * Store a newly created article in storage.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:articles,slug',
            'category' => 'nullable|string|max:100',
            'read_time' => 'nullable|string|max:50',
            'excerpt' => 'nullable|string',
            'content' => 'nullable|string',
            'image_url' => 'nullable|string',
            'is_published' => 'nullable|boolean',
            'published_date' => 'nullable|date',
        ]);

        if (empty($validated['slug'])) {
            $validated['slug'] = Str::slug($validated['title']) . '-' . rand(100, 999);
        }

        $article = Article::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Article created successfully.',
            'data' => $article
        ], 201);
    }

    /**
     * Display the specified article.
     *
     * @param string|int $id
     * @return JsonResponse
     */
    public function show(string|int $id): JsonResponse
    {
        $article = is_numeric($id) ? Article::find($id) : Article::where('slug', $id)->first();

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
     * Update the specified article in storage.
     *
     * @param Request $request
     * @param string|int $id
     * @return JsonResponse
     */
    public function update(Request $request, string|int $id): JsonResponse
    {
        $article = is_numeric($id) ? Article::find($id) : Article::where('slug', $id)->first();

        if (!$article) {
            return response()->json([
                'success' => false,
                'message' => 'Article not found.'
            ], 404);
        }

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:articles,slug,' . $article->id,
            'category' => 'nullable|string|max:100',
            'read_time' => 'nullable|string|max:50',
            'excerpt' => 'nullable|string',
            'content' => 'nullable|string',
            'image_url' => 'nullable|string',
            'is_published' => 'nullable|boolean',
            'published_date' => 'nullable|date',
        ]);

        if (array_key_exists('slug', $validated) && empty($validated['slug'])) {
            $validated['slug'] = Str::slug($validated['title'] ?? $article->title) . '-' . rand(100, 999);
        }

        $article->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Article updated successfully.',
            'data' => $article
        ]);
    }

    /**
     * Remove the specified article from storage.
     *
     * @param string|int $id
     * @return JsonResponse
     */
    public function destroy(string|int $id): JsonResponse
    {
        $article = is_numeric($id) ? Article::find($id) : Article::where('slug', $id)->first();

        if (!$article) {
            return response()->json([
                'success' => false,
                'message' => 'Article not found.'
            ], 404);
        }

        $article->delete();

        return response()->json([
            'success' => true,
            'message' => 'Article deleted successfully.'
        ]);
    }
}
