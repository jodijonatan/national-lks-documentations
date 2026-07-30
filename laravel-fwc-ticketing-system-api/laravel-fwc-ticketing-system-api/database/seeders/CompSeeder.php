<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CompSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // create users
        $this->call(UserSeeder::class); 
        
        // create teams
        $this->call(TeamSeeder::class);

        // create stadium
        $this->call(StadiumSeeder::class);

        // create fixtures
        $this->call(FixtureSeeder::class); 
    }
}
