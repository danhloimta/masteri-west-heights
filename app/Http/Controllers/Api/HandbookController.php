<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Handbook;
use Illuminate\Http\Request;

class HandbookController extends Controller
{
    public function index()
    {
        return Handbook::orderBy('order')->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'content' => 'nullable|string',
            'icon' => 'required|string',
            'external_link' => 'nullable|string|max:255',
            'order' => 'integer',
            'is_active' => 'boolean',
        ]);

        return Handbook::create($validated);
    }

    public function show(Handbook $handbook)
    {
        return $handbook;
    }

    public function update(Request $request, Handbook $handbook)
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'content' => 'nullable|string',
            'icon' => 'sometimes|required|string',
            'external_link' => 'nullable|string|max:255',
            'order' => 'integer',
            'is_active' => 'boolean',
        ]);

        $handbook->update($validated);
        return $handbook;
    }

    public function destroy(Handbook $handbook)
    {
        $handbook->delete();
        return response()->noContent();
    }
}
