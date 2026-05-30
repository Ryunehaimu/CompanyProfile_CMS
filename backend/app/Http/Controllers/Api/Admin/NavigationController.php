<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Navigation;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class NavigationController extends Controller
{
    /**
     * Display a listing of the navigations.
     *
     * @return JsonResponse
     */
    public function index(): JsonResponse
    {
        $navigations = Navigation::orderBy('order', 'asc')->get();

        return response()->json([
            'success' => true,
            'data' => $navigations
        ]);
    }

    /**
     * Store a newly created navigation in storage.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'label' => 'required|string|max:255',
            'url' => 'required|string|max:255',
            'order' => 'nullable|integer',
        ]);

        $navigation = Navigation::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Navigation created successfully.',
            'data' => $navigation
        ], 201);
    }

    /**
     * Display the specified navigation.
     *
     * @param int $id
     * @return JsonResponse
     */
    public function show(int $id): JsonResponse
    {
        $navigation = Navigation::find($id);

        if (!$navigation) {
            return response()->json([
                'success' => false,
                'message' => 'Navigation not found.'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $navigation
        ]);
    }

    /**
     * Update the specified navigation in storage.
     *
     * @param Request $request
     * @param int $id
     * @return JsonResponse
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $navigation = Navigation::find($id);

        if (!$navigation) {
            return response()->json([
                'success' => false,
                'message' => 'Navigation not found.'
            ], 404);
        }

        $validated = $request->validate([
            'label' => 'required|string|max:255',
            'url' => 'required|string|max:255',
            'order' => 'nullable|integer',
        ]);

        $navigation->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Navigation updated successfully.',
            'data' => $navigation
        ]);
    }

    /**
     * Remove the specified navigation from storage.
     *
     * @param int $id
     * @return JsonResponse
     */
    public function destroy(int $id): JsonResponse
    {
        $navigation = Navigation::find($id);

        if (!$navigation) {
            return response()->json([
                'success' => false,
                'message' => 'Navigation not found.'
            ], 404);
        }

        $navigation->delete();

        return response()->json([
            'success' => true,
            'message' => 'Navigation deleted successfully.'
        ]);
    }
}
