<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Laravel\Sanctum\PersonalAccessToken;

class PersonalTokenSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        foreach(User::all() as $i => $user) {
            $plainTextToken = "initoken" . $user->id;
            PersonalAccessToken::create([
                'tokenable_type' => 'App\Models\User',
                'tokenable_id' => $user->id,
                'name' => 'api',
                'token' => hash('sha256', $plainTextToken),
                'abilities' => '[*]'
            ]);
        }
    }
}
