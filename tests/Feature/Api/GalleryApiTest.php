<?php

namespace Tests\Feature\Api;

use App\Models\Gallery;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class GalleryApiTest extends TestCase
{
    use RefreshDatabase;

    protected $user;

    protected function setUp(): void
    {
        parent::setUp();
        $this->user = User::factory()->create();
    }

    public function test_can_create_gallery()
    {
        $response = $this->actingAs($this->user)
            ->postJson('/api/v1/galleries', [
                'title' => 'New Gallery',
                'description' => 'Photos from event',
            ]);

        $response->assertStatus(201)
            ->assertJsonPath('data.title', 'New Gallery');
    }

    public function test_can_delete_gallery()
    {
        $gallery = Gallery::create([
            'title' => 'Delete Me',
            'created_by' => $this->user->id,
        ]);

        $response = $this->actingAs($this->user)
            ->deleteJson("/api/v1/galleries/{$gallery->id}");

        $response->assertStatus(200);
        $this->assertDatabaseMissing('galleries', ['id' => $gallery->id]);
    }
}
