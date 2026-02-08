<?php

namespace Tests\Feature\Api;

use App\Models\Event;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class EventApiTest extends TestCase
{
    use RefreshDatabase;

    protected $user;

    protected function setUp(): void
    {
        parent::setUp();
        $this->user = User::factory()->create();
    }

    public function test_can_list_events()
    {
        Event::create([
            'title' => 'Test Event',
            'slug' => 'test-event',
            'description' => 'Desc',
            'start_date' => now()->addDay(),
            'status' => 'upcoming',
            'created_by' => $this->user->id,
        ]);

        $response = $this->getJson('/api/v1/events');

        $response->assertStatus(200)
            ->assertJsonCount(1, 'data');
    }

    public function test_can_create_event()
    {
        $response = $this->actingAs($this->user)
            ->postJson('/api/v1/events', [
                'title' => 'New Event',
                'description' => 'Short desc',
                'start_date' => now()->addDays(2)->toIso8601String(),
                'status' => 'upcoming',
            ]);

        $response->assertStatus(201)
            ->assertJsonPath('data.title', 'New Event');
    }
}
