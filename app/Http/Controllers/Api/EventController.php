<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreEventRequest;
use App\Http\Requests\UpdateEventRequest;
use App\Http\Resources\EventResource;
use App\Models\Event;
use App\Services\FileUploadService;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class EventController extends Controller
{
    public function __construct(
        private FileUploadService $fileUploadService
    ) {}

    public function index(Request $request)
    {
        $query = Event::with('creator');

        // Filter by status
        if ($request->has('status') && $request->status !== 'all') {
            match ($request->status) {
                'upcoming' => $query->upcoming(),
                'ongoing' => $query->ongoing(),
                default => $query->where('status', $request->status)
            };
        }

        $events = $query->latest()
            ->paginate($request->get('per_page', 15));

        return EventResource::collection($events);
    }

    public function showBySlug(string $slug)
    {
        $event = Event::with('creator')
            ->where('slug', $slug)
            ->firstOrFail();

        return new EventResource($event);
    }

    public function show(Event $event)
    {
        return new EventResource($event->load('creator'));
    }

    public function store(StoreEventRequest $request)
    {
        $data = $request->validated();
        $data['slug'] = Str::slug($data['title']);
        $data['created_by'] = $request->user()->id;

        if ($request->hasFile('featured_image')) {
            $data['featured_image'] = $this->fileUploadService->uploadImage($request->file('featured_image'), 'events');
        }

        $event = Event::create($data);

        return new EventResource($event->load('creator'));
    }

    public function update(UpdateEventRequest $request, Event $event)
    {
        $data = $request->validated();

        if (isset($data['title'])) {
            $data['slug'] = Str::slug($data['title']);
        }

        if ($request->hasFile('featured_image')) {
            if ($event->featured_image) {
                $this->fileUploadService->deleteImage($event->featured_image);
            }
            $data['featured_image'] = $this->fileUploadService->uploadImage($request->file('featured_image'), 'events');
        }

        $event->update($data);

        return new EventResource($event->load('creator'));
    }

    public function destroy(Event $event)
    {
        if ($event->featured_image) {
            $this->fileUploadService->deleteImage($event->featured_image);
        }

        $event->delete();

        return response()->json(['message' => 'Event deleted successfully']);
    }

    public function calendar(Request $request)
    {
        // Return events formatted for calendar view
        $events = Event::query()
            ->when($request->has('month'), function ($query) use ($request) {
                $month = \Carbon\Carbon::parse($request->month);
                $query->whereBetween('start_date', [
                    $month->startOfMonth(),
                    $month->copy()->endOfMonth()
                ]);
            })
            ->get(['id', 'title', 'start_date', 'end_date', 'status', 'slug']);

        return response()->json($events);
    }
}
