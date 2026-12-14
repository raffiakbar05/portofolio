<?php

namespace Tests\Feature;

use Database\Seeders\PortfolioSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_application_returns_a_successful_response(): void
    {
        $this->seed(PortfolioSeeder::class);

        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertSee('Achmad Raffi Akbar Baihaqy');
        $response->assertSee('SMK TELKOM SIDOARJO');
        $response->assertSee('Laravel');
        $response->assertSee('Jobnation IT Source');
        $response->assertSee('Redesain KAI Access Mobile App');
        $response->assertSee('akbarbaihaqy0@gmail.com');
    }
}
