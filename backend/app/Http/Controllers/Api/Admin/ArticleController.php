<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ArticleController extends Controller
{
    public function index(): JsonResponse
    {
        $articles = Article::orderBy('id', 'desc')->get();
        return response()->json([
            'success' => true,
            'data' => $articles
        ]);
    }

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

    public function show(Article $article): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $article
        ]);
    }

    public function update(Request $request, Article $article): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'slug' => 'sometimes|required|string|max:255|unique:articles,slug,' . $article->id,
            'category' => 'nullable|string|max:100',
            'read_time' => 'nullable|string|max:50',
            'excerpt' => 'nullable|string',
            'content' => 'nullable|string',
            'image_url' => 'nullable|string',
            'is_published' => 'nullable|boolean',
            'published_date' => 'nullable|date',
        ]);

        $article->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Article updated successfully.',
            'data' => $article
        ]);
    }

    public function destroy(Article $article): JsonResponse
    {
        $article->delete();
        return response()->json([
            'success' => true,
            'message' => 'Article deleted successfully.'
        ]);
    }
}
