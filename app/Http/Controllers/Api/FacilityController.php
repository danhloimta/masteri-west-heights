<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Facility;
use Illuminate\Http\Request;

class FacilityController extends Controller
{
    public function index()
    {
        return Facility::orderBy('order')->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'status' => 'required|string',
            'icon' => 'required|string',
            'color_class' => 'required|string',
            'order' => 'integer',
            'is_active' => 'boolean',
        ]);

        return Facility::create($validated);
    }

    public function show(Facility $facility)
    {
        return $facility;
    }

    public function update(Request $request, Facility $facility)
    {
        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'status' => 'sometimes|required|string',
            'icon' => 'sometimes|required|string',
            'color_class' => 'sometimes|required|string',
            'order' => 'integer',
            'is_active' => 'boolean',
        ]);

        $facility->update($validated);
        return $facility;
    }

    public function destroy(Facility $facility)
    {
        $facility->delete();
        return response()->noContent();
    }
}
