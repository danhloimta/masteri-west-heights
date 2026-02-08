<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Feedback;
use Illuminate\Http\Request;

class FeedbackController extends Controller
{
    /**
     * Store a newly created feedback in storage.
     */
    public function index()
    {
        return Feedback::latest()->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'apartment_number' => 'required|string|max:50',
            'content' => 'required|string',
        ]);

        $feedback = Feedback::create($validated);

        return response()->json([
            'message' => 'Cảm ơn bạn đã gửi ý kiến. Chúng tôi sẽ phản hồi sớm nhất có thể.',
            'feedback' => $feedback
        ], 201);
    }

    public function update(Request $request, Feedback $feedback)
    {
        $validated = $request->validate([
            'status' => 'sometimes|string',
            'is_read' => 'boolean',
        ]);

        $feedback->update($validated);
        return $feedback;
    }

    public function destroy(Feedback $feedback)
    {
        $feedback->delete();
        return response()->noContent();
    }
}
