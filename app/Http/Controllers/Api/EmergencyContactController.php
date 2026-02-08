<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\EmergencyContact;
use Illuminate\Http\Request;

class EmergencyContactController extends Controller
{
    public function index()
    {
        return EmergencyContact::orderBy('order')->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'label' => 'required|string|max:255',
            'phone' => 'required|string|max:20',
            'sub_label' => 'nullable|string|max:255',
            'color_class' => 'required|string',
            'order' => 'integer',
        ]);

        return EmergencyContact::create($validated);
    }

    public function show(EmergencyContact $emergencyContact)
    {
        return $emergencyContact;
    }

    public function update(Request $request, EmergencyContact $emergencyContact)
    {
        $validated = $request->validate([
            'label' => 'sometimes|required|string|max:255',
            'phone' => 'sometimes|required|string|max:20',
            'sub_label' => 'nullable|string|max:255',
            'color_class' => 'sometimes|required|string',
            'order' => 'integer',
        ]);

        $emergencyContact->update($validated);
        return $emergencyContact;
    }

    public function destroy(EmergencyContact $emergencyContact)
    {
        $emergencyContact->delete();
        return response()->noContent();
    }
}
