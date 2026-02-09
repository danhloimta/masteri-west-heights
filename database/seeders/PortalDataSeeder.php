<?php

namespace Database\Seeders;

use App\Models\Announcement;
use App\Models\EmergencyContact;
use App\Models\Facility;
use App\Models\Handbook;
use Illuminate\Database\Seeder;

class PortalDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Results for Facility Status
        $facilities = [
            ['name' => 'Bể bơi', 'status' => 'Mở cửa', 'color_class' => 'text-emerald-500', 'icon' => 'Waves'],
            ['name' => 'Phòng Gym', 'status' => 'Đang hoạt động', 'color_class' => 'text-emerald-500', 'icon' => 'Dumbbell'],
            ['name' => 'Hầm xe B1/B2', 'status' => 'Còn chỗ', 'color_class' => 'text-emerald-500', 'icon' => 'Car'],
            ['name' => 'Thang máy', 'status' => 'Bình thường', 'color_class' => 'text-emerald-500', 'icon' => 'Building2'],
        ];

        foreach ($facilities as $index => $facility) {
            Facility::create(array_merge($facility, ['order' => $index]));
        }

        // Emergency Hotlines
        $hotlines = [
            [
                'label' => 'An ninh / Bảo vệ',
                'phone' => '037 991 0808',
                'color_class' => 'bg-red-50 text-red-600',
                'sub_label' => 'Hỗ trợ 24/7',
            ],
            [
                'label' => 'Kỹ thuật tòa nhà',
                'phone' => '037 991 1818',
                'color_class' => 'bg-blue-50 text-blue-600',
                'sub_label' => 'Bảo hành, bảo trì, kỹ thuật',
            ],
            [
                'label' => 'Lễ tân / CSKH',
                'phone' => '083 479 8159',
                'color_class' => 'bg-emerald-50 text-emerald-600',
                'sub_label' => 'Lễ tân, thủ tục cư dân, CSKH',
            ],
        ];

        foreach ($hotlines as $index => $hotline) {
            EmergencyContact::create(array_merge($hotline, ['order' => $index]));
        }

        // Handbooks
        $handbooks = [
            ['title' => 'Thủ tục Cư dân', 'description' => 'Đăng ký tạm trú, cấp thẻ cư dân, đăng ký chuyển đồ.', 'icon' => 'FileText'],
            ['title' => 'Biểu phí & Dịch vụ', 'description' => 'Phí quản lý, phí gửi xe, biểu giá điện nước.', 'icon' => 'Building2'],
            ['title' => 'Nội quy Nhà chung cư', 'description' => 'Quy định nuôi thú cưng, thi công nội thất, an ninh.', 'icon' => 'ShieldCheck'],
            ['title' => 'Liên hệ khẩn cấp', 'description' => 'Danh sách hotline quan trọng cho mọi tình huống.', 'icon' => 'PhoneCall'],
        ];

        foreach ($handbooks as $index => $handbook) {
            Handbook::create(array_merge($handbook, ['order' => $index]));
        }

        // Announcements
        $announcements = [
            ['title' => 'Bảo trì Thang máy Tòa B', 'type' => 'Kỹ thuật', 'published_at' => now()->addDays(2)],
            ['title' => 'Phun thuốc diệt côn trùng', 'type' => 'Vệ sinh', 'published_at' => now()->addDays(4)],
            ['title' => 'Tạm ngưng cấp nước Tòa A', 'type' => 'Khẩn cấp', 'published_at' => now()->subDay()],
        ];

        foreach ($announcements as $announcement) {
            Announcement::create($announcement);
        }
    }
}
