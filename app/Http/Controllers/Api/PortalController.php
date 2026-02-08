<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use App\Models\EmergencyContact;
use App\Models\Facility;
use App\Models\Handbook;
use App\Models\SystemSetting;
use Illuminate\Http\Request;

class PortalController extends Controller
{
    /**
     * Get all data for the resident portal home page.
     */
    public function index()
    {
        return response()->json([
            'facilities' => Facility::where('is_active', true)->orderBy('order')->get(),
            'emergency_contacts' => EmergencyContact::orderBy('order')->get(),
            'handbooks' => Handbook::where('is_active', true)->orderBy('order')->get(),
            'announcements' => Announcement::where('is_active', true)
                ->orderBy('published_at', 'desc')
                ->take(3)
                ->get()
                ->map(function ($item) {
                    return [
                        'id' => $item->id,
                        'title' => $item->title,
                        'type' => $item->type,
                        'time' => $item->published_at ? $item->published_at->format('H:i - d/m') : 'N/A',
                    ];
                }),
            'settings' => SystemSetting::all()->pluck('value', 'key'),
        ]);
    }
}
