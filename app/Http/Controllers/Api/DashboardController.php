<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\News;
use App\Models\Event;
use App\Models\Gallery;
use App\Models\User;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        $newsCount = News::count();
        $eventCount = Event::count();
        $galleryCount = Gallery::count();
        $userCount = User::count();

        $recentNews = News::with(['category', 'creator'])
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($news) {
                return [
                    'id' => $news->id,
                    'title' => $news->title,
                    'type' => 'news',
                    'author' => $news->creator->name ?? 'Admin',
                    'time' => $news->created_at->diffForHumans(),
                    'status' => $news->status,
                ];
            });

        $upcomingEvents = Event::upcoming()
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($event) {
                return [
                    'id' => $event->id,
                    'title' => $event->title,
                    'type' => 'event',
                    'author' => $event->creator->name ?? 'Admin',
                    'time' => $event->start_date->diffForHumans(),
                    'status' => $event->status,
                ];
            });

        return response()->json([
            'stats' => [
                [
                    'name' => 'Tin tức',
                    'value' => number_format($newsCount),
                    'trend' => News::whereDate('created_at', today())->count() . ' hôm nay',
                ],
                [
                    'name' => 'Sự kiện',
                    'value' => number_format($eventCount),
                    'trend' => Event::upcoming()->count() . ' sắp tới',
                ],
                [
                    'name' => 'Album ảnh',
                    'value' => number_format($galleryCount),
                    'trend' => Gallery::whereDate('created_at', '>=', now()->startOfWeek())->count() . ' tuần này',
                ],
                [
                    'name' => 'Người dùng',
                    'value' => number_format($userCount),
                    'trend' => 'Hệ thống quản trị',
                ],
            ],
            'recent_activities' => $recentNews->concat($upcomingEvents)->sortByDesc('created_at')->values()->take(5)
        ]);
    }
}
