<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreGalleryRequest;
use App\Http\Resources\GalleryResource;
use App\Models\Gallery;
use App\Services\FileUploadService;
use Illuminate\Http\Request;

class GalleryController extends Controller
{
    public function __construct(
        private FileUploadService $fileUploadService
    ) {}

    public function index(Request $request)
    {
        $galleries = Gallery::with(['images', 'creator'])
            ->latest()
            ->paginate($request->get('per_page', 12));

        return GalleryResource::collection($galleries);
    }

    public function show(Gallery $gallery)
    {
        return new GalleryResource($gallery->load(['images', 'creator']));
    }

    public function store(StoreGalleryRequest $request)
    {
        $gallery = Gallery::create([
            'title' => $request->title,
            'description' => $request->description,
            'event_date' => $request->event_date,
            'created_by' => $request->user()->id,
        ]);

        // Handle multiple image uploads
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $index => $image) {
                $path = $this->fileUploadService->uploadImage($image, 'galleries');

                $gallery->images()->create([
                    'image_path' => $path,
                    'caption' => $request->captions[$index] ?? null,
                    'order' => $index,
                ]);
            }
        }

        return new GalleryResource($gallery->load('images'));
    }

    public function update(\App\Http\Requests\UpdateGalleryRequest $request, Gallery $gallery)
    {
        $gallery->update([
            'title' => $request->title ?? $gallery->title,
            'description' => $request->description ?? $gallery->description,
            'event_date' => $request->event_date ?? $gallery->event_date,
        ]);

        // Handle additional image uploads
        if ($request->hasFile('images')) {
            $lastOrder = $gallery->images()->max('order') ?? -1;
            foreach ($request->file('images') as $index => $image) {
                $path = $this->fileUploadService->uploadImage($image, 'galleries');

                $gallery->images()->create([
                    'image_path' => $path,
                    'caption' => $request->captions[$index] ?? null,
                    'order' => $lastOrder + $index + 1,
                ]);
            }
        }

        return new GalleryResource($gallery->load('images'));
    }

    public function destroy(Gallery $gallery)
    {
        // Delete all images from storage
        foreach ($gallery->images as $image) {
            $this->fileUploadService->deleteImage($image->image_path);
        }

        $gallery->delete();

        return response()->json(['message' => 'Gallery deleted successfully']);
    }

    public function deleteImage(\App\Models\GalleryImage $image)
    {
        $this->fileUploadService->deleteImage($image->image_path);
        $image->delete();
        return response()->json(['message' => 'Image deleted successfully']);
    }
}
