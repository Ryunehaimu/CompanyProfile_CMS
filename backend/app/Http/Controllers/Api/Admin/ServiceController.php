<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ServiceController extends Controller
{
    /**
     * Display a listing of the services.
     *
     * @return JsonResponse
     */
    public function index(): JsonResponse
    {
        $services = Service::orderBy('created_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'data' => $services
        ]);
    }

    /**
     * Store a newly created service in storage.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:services,slug',
            'description' => 'nullable|string',
            'icon' => 'nullable|string|max:255',
            'is_wide' => 'nullable|boolean',
            'image_url' => 'nullable|string|max:1000',
            'equipments' => 'nullable|string',
            'packages' => 'nullable|array',
            'gallery_images' => 'nullable|array',
            'service_type' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:255',
            'operational_guide' => 'nullable|string',
            'booking_title' => 'nullable|string|max:255',
            'booking_note' => 'nullable|string',
            'booking_status_slot' => 'nullable|string|max:255',
            'booking_estimation' => 'nullable|string|max:255',
            'booking_cta_text' => 'nullable|string|max:255',
            'whatsapp_number' => 'nullable|string|max:255',
        ]);

        $service = Service::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Service created successfully.',
            'data' => $service
        ], 201);
    }

    /**
     * Display the specified service.
     *
     * @param int $id
     * @return JsonResponse
     */
    public function show(int $id): JsonResponse
    {
        $service = Service::find($id);

        if (!$service) {
            return response()->json([
                'success' => false,
                'message' => 'Service not found.'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $service
        ]);
    }

    /**
     * Update the specified service in storage.
     *
     * @param Request $request
     * @param int $id
     * @return JsonResponse
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $service = Service::find($id);

        if (!$service) {
            return response()->json([
                'success' => false,
                'message' => 'Service not found.'
            ], 404);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => [
                'required',
                'string',
                'max:255',
                Rule::unique('services')->ignore($service->id),
            ],
            'description' => 'nullable|string',
            'icon' => 'nullable|string|max:255',
            'is_wide' => 'nullable|boolean',
            'image_url' => 'nullable|string|max:1000',
            'equipments' => 'nullable|string',
            'packages' => 'nullable|array',
            'gallery_images' => 'nullable|array',
            'service_type' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:255',
            'operational_guide' => 'nullable|string',
            'booking_title' => 'nullable|string|max:255',
            'booking_note' => 'nullable|string',
            'booking_status_slot' => 'nullable|string|max:255',
            'booking_estimation' => 'nullable|string|max:255',
            'booking_cta_text' => 'nullable|string|max:255',
            'whatsapp_number' => 'nullable|string|max:255',
        ]);

        $service->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Service updated successfully.',
            'data' => $service
        ]);
    }

    /**
     * Remove the specified service from storage.
     *
     * @param int $id
     * @return JsonResponse
     */
    public function destroy(int $id): JsonResponse
    {
        $service = Service::find($id);

        if (!$service) {
            return response()->json([
                'success' => false,
                'message' => 'Service not found.'
            ], 404);
        }

        $service->delete();

        return response()->json([
            'success' => true,
            'message' => 'Service deleted successfully.'
        ]);
    }
}
