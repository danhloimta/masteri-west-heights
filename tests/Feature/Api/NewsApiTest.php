<?php

namespace Tests\Feature\Api;

use App\Models\News;
use App\Models\NewsCategory;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class NewsApiTest extends TestCase
{
    use RefreshDatabase;

    protected $user;
    protected $category;

    protected function setUp(): void
    {
        parent::setUp();
        $this->user = User::factory()->create();
        $this->category = NewsCategory::create(['name' => 'Test Cat', 'slug' => 'test-cat']);
    }

    public function test_can_list_news()
    {
        News::create([
            'category_id' => $this->category->id,
            'title' => 'Test News',
            'slug' => 'test-news',
            'content' => 'Content',
            'status' => 'published',
            'published_at' => now(),
            'created_by' => $this->user->id,
        ]);

        $response = $this->getJson('/api/v1/news');

        $response->assertStatus(200)
            ->assertJsonCount(1, 'data');
    }

    public function test_can_create_news()
    {
        $response = $this->actingAs($this->user)
            ->postJson('/api/v1/news', [
                'category_id' => $this->category->id,
                'title' => 'New Article',
                'content' => 'Content body',
                'status' => 'draft',
            ]);

        $response->assertStatus(201)
            ->assertJsonPath('data.title', 'New Article');
    }

    public function test_can_update_news()
    {
        $news = News::create([
            'category_id' => $this->category->id,
            'title' => 'Old Title',
            'slug' => 'old-title',
            'content' => 'Content',
            'created_by' => $this->user->id,
        ]);

        $response = $this->actingAs($this->user)
            ->putJson("/api/v1/news/{$news->id}", [
                'title' => 'Updated Title',
            ]);

        $response->assertStatus(200)
            ->assertJsonPath('data.title', 'Updated Title');
    }

    public function test_can_delete_news()
    {
        $news = News::create([
            'category_id' => $this->category->id,
            'title' => 'To Delete',
            'slug' => 'to-delete',
            'content' => 'Content',
            'created_by' => $this->user->id,
        ]);

        $response = $this->actingAs($this->user)
            ->deleteJson("/api/v1/news/{$news->id}");

        $response->assertStatus(200);
        $this->assertSoftDeleted('news', ['id' => $news->id]);
    }
}
