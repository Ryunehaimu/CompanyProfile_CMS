<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SiteSettingController extends Controller
{
    public function index(): JsonResponse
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

    public function updateBulk(Request $request): JsonResponse
    {
        $settingsData = $request->input('settings', []);

        foreach ($settingsData as $key => $value) {
            SiteSetting::updateOrCreate(
                ['key' => $key],
                ['value' => $value]
            );
        }

        return response()->json([
            'success' => true,
            'message' => 'Site settings updated successfully.'
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'key' => 'required|string|max:100|unique:site_settings,key',
            'value' => 'nullable|string',
            'label' => 'nullable|string|max:255',
            'group' => 'nullable|string|max:50',
        ]);

        $setting = SiteSetting::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Setting created successfully.',
            'data' => $setting
        ], 201);
    }

    public function update(Request $request, SiteSetting $siteSetting): JsonResponse
    {
        $validated = $request->validate([
            'value' => 'nullable|string',
            'label' => 'nullable|string|max:255',
            'group' => 'nullable|string|max:50',
        ]);

        $siteSetting->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Setting updated successfully.',
            'data' => $siteSetting
        ]);
    }

    public function destroy(SiteSetting $siteSetting): JsonResponse
    {
        $siteSetting->delete();
        return response()->json([
            'success' => true,
            'message' => 'Setting deleted successfully.'
        ]);
    }
}
