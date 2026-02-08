<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\NewsCategoryResource;
use App\Models\NewsCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class NewsCategoryController extends Controller
{
    public function index(Request $request)
    {
        $query = NewsCategory::query();

        if ($request->has('with_news')) {
            $query->with(['latestNews' => function ($q) {
                $q->where('status', 'published');
            }]);
        }

        return NewsCategoryResource::collection($query->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        $validated['slug'] = Str::slug($validated['name']);

        $category = NewsCategory::create($validated);

        return response()->json($category, 201);
    }

    public function show(NewsCategory $newsCategory) // Parameter name matches route model binding if resource used
    {
        // Route::apiResource('categories', ...) uses {category} by default for names, but here we used NewsCategoryController.
        // If we use apiResource('categories', NewsCategoryController::class), the parameter is {category}.
        // We should standardise. Let's assume input is model bound.
        return $newsCategory;
    }

    public function update(Request $request, NewsCategory $newsCategory)
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'is_active' => 'boolean',
        ]);

        if (isset($validated['name'])) {
            $validated['slug'] = Str::slug($validated['name']);
        }

        $newsCategory->update($validated);

        return $newsCategory;
    }

    public function destroy(NewsCategory $newsCategory)
    {
        $newsCategory->delete();
        return response()->json(null, 204);
    }
}
