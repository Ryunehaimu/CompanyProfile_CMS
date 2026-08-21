<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class MediaUploadController extends Controller
{
    /**
     * Upload an image file (png, jpg, jpeg, webp) up to 10 MB.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function upload(Request $request): JsonResponse
    {
        $request->validate([
            'image' => 'required|file|mimes:png,jpg,jpeg,webp,avif,svg,gif,jfif|max:10240', // 10MB max
            'folder' => 'nullable|string|max:50',
        ], [
            'image.required' => 'Please select an image file to upload.',
            'image.file' => 'The uploaded item must be a valid file.',
            'image.mimes' => 'Only PNG, JPG, JPEG, WEBP, AVIF, SVG, and GIF image formats are supported.',
            'image.max' => 'Image size cannot exceed 10 MB.',
        ]);

        $file = $request->file('image');
        $folder = $request->input('folder', 'general');
        $sanitizedFolder = preg_replace('/[^a-zA-Z0-9_-]/', '', $folder) ?: 'general';

        $destinationPath = public_path('uploads/' . $sanitizedFolder);
        if (!file_exists($destinationPath)) {
            mkdir($destinationPath, 0755, true);
        }

        $extension = $file->getClientOriginalExtension() ?: 'webp';
        $originalName = pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME);
        $slugName = Str::slug(substr($originalName, 0, 30)) ?: 'media';
        $filename = $slugName . '_' . time() . '_' . Str::random(6) . '.' . strtolower($extension);

        $file->move($destinationPath, $filename);

        $relativeUrl = '/uploads/' . $sanitizedFolder . '/' . $filename;
        $fullUrl = url('uploads/' . $sanitizedFolder . '/' . $filename);

        return response()->json([
            'success' => true,
            'message' => 'Image uploaded successfully.',
            'data' => [
                'url' => $fullUrl,
                'relative_url' => $relativeUrl,
                'filename' => $filename,
                'size_bytes' => filesize($destinationPath . '/' . $filename),
                'mime_type' => 'image/' . strtolower($extension),
            ]
        ], 201);
    }
}
