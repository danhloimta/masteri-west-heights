<?php

namespace Database\Seeders;

use App\Models\Event;
use App\Models\News;
use App\Models\NewsCategory;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create Admin User
        $admin = User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'password' => bcrypt('password'),
        ]);

        // Create Categories
        $categories = [
            ['name' => 'Thông báo', 'slug' => 'thong-bao'],
            ['name' => 'Tin tức', 'slug' => 'tin-tuc'],
            ['name' => 'Sự kiện', 'slug' => 'su-kien'],
            ['name' => 'Tiện ích', 'slug' => 'tien-ich'],
        ];

        foreach ($categories as $cat) {
            NewsCategory::create($cat);
        }

        // Create Sample News
        News::create([
            'category_id' => 1,
            'title' => 'Thông báo bảo trì thang máy',
            'slug' => 'thong-bao-bao-tri-thang-may',
            'excerpt' => 'Ban quản lý thông báo lịch bảo trì thang máy định kỳ.',
            'content' => '<p>Ban quản lý xin thông báo...',
            'status' => 'published',
            'published_at' => now(),
            'created_by' => $admin->id,
        ]);

        News::create([
            'category_id' => 2,
            'title' => 'Tin tức hoạt động cộng đồng',
            'slug' => 'tin-tuc-hoat-dong-cong-dong',
            'excerpt' => 'Tổng kết hoạt động...',
            'content' => '<p>Nội dung chi tiết...',
            'status' => 'draft',
            'created_by' => $admin->id,
        ]);

        // Create Sample Event
        Event::create([
            'title' => 'Hội nghị cư dân 2024',
            'slug' => 'hoi-nghi-cu-dan-2024',
            'description' => 'Hội nghị thường niên...',
            'content' => '<p>Chi tiết hội nghị...',
            'location' => 'Sảnh A',
            'start_date' => now()->addDays(5),
            'end_date' => now()->addDays(5)->addHours(2),
            'status' => 'upcoming',
            'created_by' => $admin->id,
        ]);
    }
}
