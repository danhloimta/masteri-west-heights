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

class BotNewsController extends Controller
{
    public function __construct(
        private FileUploadService $fileUploadService
    ) {}

    public function index(Request $request)
    {
        $query = News::with(['category', 'creator'])->latest();

        if ($request->has('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        if ($request->has('category')) {
            $query->byCategory($request->category);
        }

        if ($request->has('search')) {
            $query->where('title', 'like', "%{$request->search}%");
        }

        $news = $query->paginate($request->get('per_page', 15));

        return NewsResource::collection($news);
    }

    public function store(StoreNewsRequest $request)
    {
        $data = $request->validated();
        $data['slug'] = Str::slug($data['title']);

        // Attribute to configured bot user (required, vì cột created_by không cho null)
        $botUserId = config('services.bot.user_id', 1) ?? 1;
        if (empty($botUserId)) {
            return response()->json([
                'message' => 'BOT_USER_ID is not configured. Please set BOT_USER_ID in .env so bot-created news can be attributed to a user.',
            ], 500);
        }
        $data['created_by'] = $botUserId;

        if (($data['status'] ?? null) === 'published') {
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
}

