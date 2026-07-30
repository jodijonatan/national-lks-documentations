<?php

namespace Database\Seeders;

use App\Models\Stadium;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class StadiumSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $stadiums = [
            ["name" => "Mexico City Stadium", "city" => "Mexico City", "capacity" => 83000],
            ["name" => "Estadio Guadalajara", "city" => "Guadalajara (Zapopan)", "capacity" => 48000],
            ["name" => "Estadio Monterrey", "city" => "Monterrey (Guadalupe)", "capacity" => 53500],
            ["name" => "Dallas Stadium", "city" => "Dallas (Arlington, Texas)", "capacity" => 94000],
            ["name" => "Houston Stadium", "city" => "Houston", "capacity" => 72000],
            ["name" => "Kansas City Stadium", "city" => "Kansas City", "capacity" => 73000],
            ["name" => "Atlanta Stadium", "city" => "Atlanta", "capacity" => 75000],
            ["name" => "Miami Stadium", "city" => "Miami (Miami Gardens)", "capacity" => 65000],
            ["name" => "Boston Stadium", "city" => "Boston (Foxborough)", "capacity" => 65000],
            ["name" => "Philadelphia Stadium", "city" => "Philadelphia", "capacity" => 69000],
            ["name" => "New York/New Jersey Stadium", "city" => "New York/New Jersey (East Rutherford)", "capacity" => 82500],
            ["name" => "Toronto Stadium", "city" => "Toronto", "capacity" => 45000],
            ["name" => "BC Place Vancouver", "city" => "Vancouver", "capacity" => 54000],
            ["name" => "Seattle Stadium", "city" => "Seattle", "capacity" => 69000],
            ["name" => "San Francisco Bay Area Stadium", "city" => "San Francisco Bay Area (Santa Clara)", "capacity" => 71000],
            ["name" => "Los Angeles Stadium", "city" => "Los Angeles (Inglewood)", "capacity" => 70000]
        ];

        // create stadium section
        $sections = [
            [
                "name" => "Regular",
                "capacity" => 0,
            ],
            [
                "name" => "Premium",
                "capacity" => 2000,
            ],
            [
                "name" => "VIP",
                "capacity" => 500,
            ],
            [
                "name" => "Accessible",
                "capacity" => 10,
            ]
        ]; 
        foreach ($stadiums as $stadium) {
            $stadium = Stadium::create($stadium);
            foreach ($sections as $section) {
                if ($section['name'] === 'Regular') {
                    $section['capacity'] = $stadium->capacity - 2510;
                }
                $stadium->sections()->create($section);
            } 
        }
    }
}
