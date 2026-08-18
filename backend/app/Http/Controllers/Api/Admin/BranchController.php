<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Branch;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BranchController extends Controller
{
    public function index(): JsonResponse
    {
        $branches = Branch::orderBy('order', 'asc')->orderBy('id', 'asc')->get();
        return response()->json([
            'success' => true,
            'data' => $branches
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'city_id' => 'nullable|string|max:100|unique:branches,city_id',
            'island' => 'required|string|max:100',
            'address' => 'required|string',
            'phone' => 'required|string|max:100',
            'hours' => 'required|string|max:255',
            'active_staff' => 'nullable|integer',
            'coord_x' => 'nullable|numeric',
            'coord_y' => 'nullable|numeric',
            'order' => 'nullable|integer',
        ]);

        if (empty($validated['city_id'])) {
            $validated['city_id'] = Str::slug($validated['name']);
        }

        $branch = Branch::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Branch hub created successfully.',
            'data' => $branch
        ], 201);
    }

    public function show(Branch $branch): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $branch
        ]);
    }

    public function update(Request $request, Branch $branch): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'city_id' => 'sometimes|required|string|max:100|unique:branches,city_id,' . $branch->id,
            'island' => 'sometimes|required|string|max:100',
            'address' => 'sometimes|required|string',
            'phone' => 'sometimes|required|string|max:100',
            'hours' => 'sometimes|required|string|max:255',
            'active_staff' => 'nullable|integer',
            'coord_x' => 'nullable|numeric',
            'coord_y' => 'nullable|numeric',
            'order' => 'nullable|integer',
        ]);

        $branch->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Branch hub updated successfully.',
            'data' => $branch
        ]);
    }

    public function destroy(Branch $branch): JsonResponse
    {
        $branch->delete();
        return response()->json([
            'success' => true,
            'message' => 'Branch hub deleted successfully.'
        ]);
    }
}
