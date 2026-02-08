<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreNewsRequest;
use App\Http\Requests\UpdateNewsRequest;
use App\Http\Resources\NewsResource;
use App\Models\News;
use App\Services\FileUploadService;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class NewsController extends Controller
{
    public function __construct(
        private FileUploadService $fileUploadService
    ) {}

    public function index(Request $request)
    {
        $query = News::with(['category', 'creator']);

        // Filter by status
        if ($request->has('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        // Filter by category
        if ($request->has('category')) {
            $query->byCategory($request->category);
        }

        // Search
        if ($request->has('search')) {
            $query->where('title', 'like', "%{$request->search}%");
        }

        // Public endpoint only shows published if no user
        if (!$request->user()) {
            $query->published();
        }

        $news = $query->latest()
            ->paginate($request->get('per_page', 15));

        return NewsResource::collection($news);
    }

    public function showBySlug(string $slug)
    {
        $news = News::with(['category', 'creator'])
            ->where('slug', $slug)
            ->firstOrFail();

        // Increment view count
        $news->increment('view_count');

        return new NewsResource($news);
    }

    public function show(News $news)
    {
        return new NewsResource($news->load(['category', 'creator']));
    }

    public function store(StoreNewsRequest $request)
    {
        $data = $request->validated();
        $data['slug'] = Str::slug($data['title']);
        $data['created_by'] = $request->user()->id;

        if ($data['status'] === 'published') {
            $data['published_at'] = now();
        }

        if ($request->hasFile('featured_image')) {
            $data['featured_image'] = $this->fileUploadService->uploadImage($request->file('featured_image'), 'news');
        }

        $news = News::create($data);

        return new NewsResource($news->load(['category', 'creator']));
    }

    public function update(UpdateNewsRequest $request, News $news)
    {
        $data = $request->validated();

        if (isset($data['title'])) {
            $data['slug'] = Str::slug($data['title']);
        }

        if ($request->hasFile('featured_image')) {
            // Delete old image
            if ($news->featured_image) {
                $this->fileUploadService->deleteImage($news->featured_image);
            }
            $data['featured_image'] = $this->fileUploadService->uploadImage($request->file('featured_image'), 'news');
        }

        if (isset($data['status']) && $data['status'] === 'published' && !$news->published_at) {
            $data['published_at'] = now();
        }

        $news->update($data);

        return new NewsResource($news->load(['category', 'creator']));
    }

    public function destroy(News $news)
    {
        if ($news->featured_image) {
            $this->fileUploadService->deleteImage($news->featured_image);
        }

        $news->delete();

        return response()->json(['message' => 'News deleted successfully']);
    }

    public function publish(News $news)
    {
        $news->update([
            'status' => 'published',
            'published_at' => now(),
        ]);

        return new NewsResource($news);
    }
}
