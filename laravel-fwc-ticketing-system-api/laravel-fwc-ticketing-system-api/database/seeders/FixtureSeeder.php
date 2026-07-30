<?php

namespace Database\Seeders;

use App\Models\Booking;
use App\Models\Fixture;
use App\Models\FixtureTicket;
use App\Models\Stadium;
use App\Models\Team;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class FixtureSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $teams = Team::all();
        $stadiums = Stadium::all();
        $fixtures = [
            ["home_team_code" => "MEX", "away_team_code" => "RSA", "stage" => "group stage", "group" => "A", "match_datetime" => "2026-06-11 13:00:00", "stadium_name" => "Mexico City Stadium", "status" => "scheduled"],
            ["home_team_code" => "KOR", "away_team_code" => "CZE", "stage" => "group stage", "group" => "A", "match_datetime" => "2026-06-11 20:00:00", "stadium_name" => "Estadio Guadalajara", "status" => "scheduled"],
            ["home_team_code" => "CAN", "away_team_code" => "BIH", "stage" => "group stage", "group" => "B", "match_datetime" => "2026-06-12 15:00:00", "stadium_name" => "Toronto Stadium", "status" => "scheduled"],
            ["home_team_code" => "USA", "away_team_code" => "PAR", "stage" => "group stage", "group" => "D", "match_datetime" => "2026-06-12 18:00:00", "stadium_name" => "Los Angeles Stadium", "status" => "scheduled"],
            ["home_team_code" => "QAT", "away_team_code" => "SUI", "stage" => "group stage", "group" => "B", "match_datetime" => "2026-06-13 12:00:00", "stadium_name" => "San Francisco Bay Area Stadium", "status" => "scheduled"],
            ["home_team_code" => "BRA", "away_team_code" => "MAR", "stage" => "group stage", "group" => "C", "match_datetime" => "2026-06-13 18:00:00", "stadium_name" => "New York/New Jersey Stadium", "status" => "scheduled"],
            ["home_team_code" => "AUS", "away_team_code" => "TUR", "stage" => "group stage", "group" => "D", "match_datetime" => "2026-06-13 21:00:00", "stadium_name" => "BC Place Vancouver", "status" => "scheduled"],
            ["home_team_code" => "HAI", "away_team_code" => "SCO", "stage" => "group stage", "group" => "C", "match_datetime" => "2026-06-13 21:00:00", "stadium_name" => "Boston Stadium", "status" => "scheduled"],
            ["home_team_code" => "GER", "away_team_code" => "CUW", "stage" => "group stage", "group" => "E", "match_datetime" => "2026-06-14 12:00:00", "stadium_name" => "Houston Stadium", "status" => "scheduled"],
            ["home_team_code" => "NED", "away_team_code" => "JPN", "stage" => "group stage", "group" => "F", "match_datetime" => "2026-06-14 15:00:00", "stadium_name" => "Dallas Stadium", "status" => "scheduled"],
            ["home_team_code" => "CIV", "away_team_code" => "ECU", "stage" => "group stage", "group" => "E", "match_datetime" => "2026-06-14 19:00:00", "stadium_name" => "Philadelphia Stadium", "status" => "scheduled"],
            ["home_team_code" => "SWE", "away_team_code" => "TUN", "stage" => "group stage", "group" => "F", "match_datetime" => "2026-06-14 20:00:00", "stadium_name" => "Estadio Monterrey", "status" => "scheduled"],
            ["home_team_code" => "ESP", "away_team_code" => "CPV", "stage" => "group stage", "group" => "H", "match_datetime" => "2026-06-15 12:00:00", "stadium_name" => "Atlanta Stadium", "status" => "scheduled"],
            ["home_team_code" => "BEL", "away_team_code" => "EGY", "stage" => "group stage", "group" => "G", "match_datetime" => "2026-06-15 12:00:00", "stadium_name" => "Seattle Stadium", "status" => "scheduled"],
            ["home_team_code" => "KSA", "away_team_code" => "URU", "stage" => "group stage", "group" => "H", "match_datetime" => "2026-06-15 18:00:00", "stadium_name" => "Miami Stadium", "status" => "scheduled"],
            ["home_team_code" => "IRN", "away_team_code" => "NZL", "stage" => "group stage", "group" => "G", "match_datetime" => "2026-06-15 18:00:00", "stadium_name" => "Los Angeles Stadium", "status" => "scheduled"],
            ["home_team_code" => "FRA", "away_team_code" => "SEN", "stage" => "group stage", "group" => "I", "match_datetime" => "2026-06-16 15:00:00", "stadium_name" => "New York/New Jersey Stadium", "status" => "scheduled"],
            ["home_team_code" => "IRQ", "away_team_code" => "NOR", "stage" => "group stage", "group" => "I", "match_datetime" => "2026-06-16 18:00:00", "stadium_name" => "Boston Stadium", "status" => "scheduled"],
            ["home_team_code" => "ARG", "away_team_code" => "ALG", "stage" => "group stage", "group" => "J", "match_datetime" => "2026-06-16 20:00:00", "stadium_name" => "Kansas City Stadium", "status" => "scheduled"],
            ["home_team_code" => "AUT", "away_team_code" => "JOR", "stage" => "group stage", "group" => "J", "match_datetime" => "2026-06-16 21:00:00", "stadium_name" => "San Francisco Bay Area Stadium", "status" => "scheduled"],
            ["home_team_code" => "POR", "away_team_code" => "COD", "stage" => "group stage", "group" => "K", "match_datetime" => "2026-06-17 12:00:00", "stadium_name" => "Houston Stadium", "status" => "scheduled"],
            ["home_team_code" => "ENG", "away_team_code" => "CRO", "stage" => "group stage", "group" => "L", "match_datetime" => "2026-06-17 15:00:00", "stadium_name" => "Dallas Stadium", "status" => "scheduled"],
            ["home_team_code" => "GHA", "away_team_code" => "PAN", "stage" => "group stage", "group" => "L", "match_datetime" => "2026-06-17 19:00:00", "stadium_name" => "Toronto Stadium", "status" => "scheduled"],
            ["home_team_code" => "UZB", "away_team_code" => "COL", "stage" => "group stage", "group" => "K", "match_datetime" => "2026-06-17 20:00:00", "stadium_name" => "Mexico City Stadium", "status" => "scheduled"],
            ["home_team_code" => "SUI", "away_team_code" => "BIH", "stage" => "group stage", "group" => "B", "match_datetime" => "2026-06-18 12:00:00", "stadium_name" => "Los Angeles Stadium", "status" => "scheduled"],
            ["home_team_code" => "CZE", "away_team_code" => "RSA", "stage" => "group stage", "group" => "A", "match_datetime" => "2026-06-18 12:00:00", "stadium_name" => "Atlanta Stadium", "status" => "scheduled"],
            ["home_team_code" => "CAN", "away_team_code" => "QAT", "stage" => "group stage", "group" => "B", "match_datetime" => "2026-06-18 15:00:00", "stadium_name" => "BC Place Vancouver", "status" => "scheduled"],
            ["home_team_code" => "MEX", "away_team_code" => "KOR", "stage" => "group stage", "group" => "A", "match_datetime" => "2026-06-18 19:00:00", "stadium_name" => "Estadio Guadalajara", "status" => "scheduled"],
            ["home_team_code" => "USA", "away_team_code" => "AUS", "stage" => "group stage", "group" => "D", "match_datetime" => "2026-06-19 12:00:00", "stadium_name" => "Seattle Stadium", "status" => "scheduled"],
            ["home_team_code" => "SCO", "away_team_code" => "MAR", "stage" => "group stage", "group" => "C", "match_datetime" => "2026-06-19 18:00:00", "stadium_name" => "Boston Stadium", "status" => "scheduled"],
            ["home_team_code" => "TUR", "away_team_code" => "PAR", "stage" => "group stage", "group" => "D", "match_datetime" => "2026-06-19 20:00:00", "stadium_name" => "San Francisco Bay Area Stadium", "status" => "scheduled"],
            ["home_team_code" => "BRA", "away_team_code" => "HAI", "stage" => "group stage", "group" => "C", "match_datetime" => "2026-06-19 21:00:00", "stadium_name" => "Philadelphia Stadium", "status" => "scheduled"],
            ["home_team_code" => "NED", "away_team_code" => "SWE", "stage" => "group stage", "group" => "F", "match_datetime" => "2026-06-20 12:00:00", "stadium_name" => "Houston Stadium", "status" => "scheduled"],
            ["home_team_code" => "GER", "away_team_code" => "CIV", "stage" => "group stage", "group" => "E", "match_datetime" => "2026-06-20 16:00:00", "stadium_name" => "Toronto Stadium", "status" => "scheduled"],
            ["home_team_code" => "ECU", "away_team_code" => "CUW", "stage" => "group stage", "group" => "E", "match_datetime" => "2026-06-20 19:00:00", "stadium_name" => "Kansas City Stadium", "status" => "scheduled"],
            ["home_team_code" => "TUN", "away_team_code" => "JPN", "stage" => "group stage", "group" => "F", "match_datetime" => "2026-06-20 22:00:00", "stadium_name" => "Estadio Monterrey", "status" => "scheduled"],
            ["home_team_code" => "ESP", "away_team_code" => "KSA", "stage" => "group stage", "group" => "H", "match_datetime" => "2026-06-21 12:00:00", "stadium_name" => "Atlanta Stadium", "status" => "scheduled"],
            ["home_team_code" => "BEL", "away_team_code" => "IRN", "stage" => "group stage", "group" => "G", "match_datetime" => "2026-06-21 12:00:00", "stadium_name" => "Los Angeles Stadium", "status" => "scheduled"],
            ["home_team_code" => "NZL", "away_team_code" => "EGY", "stage" => "group stage", "group" => "G", "match_datetime" => "2026-06-21 18:00:00", "stadium_name" => "BC Place Vancouver", "status" => "scheduled"],
            ["home_team_code" => "URU", "away_team_code" => "CPV", "stage" => "group stage", "group" => "H", "match_datetime" => "2026-06-21 18:00:00", "stadium_name" => "Miami Stadium", "status" => "scheduled"],
            ["home_team_code" => "ARG", "away_team_code" => "AUT", "stage" => "group stage", "group" => "J", "match_datetime" => "2026-06-22 12:00:00", "stadium_name" => "Dallas Stadium", "status" => "scheduled"],
            ["home_team_code" => "FRA", "away_team_code" => "IRQ", "stage" => "group stage", "group" => "I", "match_datetime" => "2026-06-22 17:00:00", "stadium_name" => "Philadelphia Stadium", "status" => "scheduled"],
            ["home_team_code" => "NOR", "away_team_code" => "SEN", "stage" => "group stage", "group" => "I", "match_datetime" => "2026-06-22 20:00:00", "stadium_name" => "New York/New Jersey Stadium", "status" => "scheduled"],
            ["home_team_code" => "JOR", "away_team_code" => "ALG", "stage" => "group stage", "group" => "J", "match_datetime" => "2026-06-22 20:00:00", "stadium_name" => "San Francisco Bay Area Stadium", "status" => "scheduled"],
            ["home_team_code" => "POR", "away_team_code" => "UZB", "stage" => "group stage", "group" => "K", "match_datetime" => "2026-06-23 12:00:00", "stadium_name" => "Houston Stadium", "status" => "scheduled"],
            ["home_team_code" => "ENG", "away_team_code" => "GHA", "stage" => "group stage", "group" => "L", "match_datetime" => "2026-06-23 16:00:00", "stadium_name" => "Boston Stadium", "status" => "scheduled"],
            ["home_team_code" => "PAN", "away_team_code" => "CRO", "stage" => "group stage", "group" => "L", "match_datetime" => "2026-06-23 19:00:00", "stadium_name" => "Toronto Stadium", "status" => "scheduled"],
            ["home_team_code" => "COL", "away_team_code" => "COD", "stage" => "group stage", "group" => "K", "match_datetime" => "2026-06-23 20:00:00", "stadium_name" => "Estadio Guadalajara", "status" => "scheduled"],
            ["home_team_code" => "BIH", "away_team_code" => "QAT", "stage" => "group stage", "group" => "B", "match_datetime" => "2026-06-24 12:00:00", "stadium_name" => "Seattle Stadium", "status" => "scheduled"],
            ["home_team_code" => "SUI", "away_team_code" => "CAN", "stage" => "group stage", "group" => "B", "match_datetime" => "2026-06-24 12:00:00", "stadium_name" => "BC Place Vancouver", "status" => "scheduled"],
            ["home_team_code" => "MAR", "away_team_code" => "HAI", "stage" => "group stage", "group" => "C", "match_datetime" => "2026-06-24 18:00:00", "stadium_name" => "Atlanta Stadium", "status" => "scheduled"],
            ["home_team_code" => "SCO", "away_team_code" => "BRA", "stage" => "group stage", "group" => "C", "match_datetime" => "2026-06-24 18:00:00", "stadium_name" => "Miami Stadium", "status" => "scheduled"],
            ["home_team_code" => "CZE", "away_team_code" => "MEX", "stage" => "group stage", "group" => "A", "match_datetime" => "2026-06-24 19:00:00", "stadium_name" => "Mexico City Stadium", "status" => "scheduled"],
            ["home_team_code" => "RSA", "away_team_code" => "KOR", "stage" => "group stage", "group" => "A", "match_datetime" => "2026-06-24 19:00:00", "stadium_name" => "Estadio Monterrey", "status" => "scheduled"],
            ["home_team_code" => "CUW", "away_team_code" => "CIV", "stage" => "group stage", "group" => "E", "match_datetime" => "2026-06-25 16:00:00", "stadium_name" => "Philadelphia Stadium", "status" => "scheduled"],
            ["home_team_code" => "ECU", "away_team_code" => "GER", "stage" => "group stage", "group" => "E", "match_datetime" => "2026-06-25 16:00:00", "stadium_name" => "New York/New Jersey Stadium", "status" => "scheduled"],
            ["home_team_code" => "JPN", "away_team_code" => "SWE", "stage" => "group stage", "group" => "F", "match_datetime" => "2026-06-25 18:00:00", "stadium_name" => "Dallas Stadium", "status" => "scheduled"],
            ["home_team_code" => "TUN", "away_team_code" => "NED", "stage" => "group stage", "group" => "F", "match_datetime" => "2026-06-25 18:00:00", "stadium_name" => "Kansas City Stadium", "status" => "scheduled"],
            ["home_team_code" => "TUR", "away_team_code" => "USA", "stage" => "group stage", "group" => "D", "match_datetime" => "2026-06-25 19:00:00", "stadium_name" => "Los Angeles Stadium", "status" => "scheduled"],
            ["home_team_code" => "PAR", "away_team_code" => "AUS", "stage" => "group stage", "group" => "D", "match_datetime" => "2026-06-25 19:00:00", "stadium_name" => "San Francisco Bay Area Stadium", "status" => "scheduled"],
            ["home_team_code" => "SEN", "away_team_code" => "IRQ", "stage" => "group stage", "group" => "I", "match_datetime" => "2026-06-26 15:00:00", "stadium_name" => "Toronto Stadium", "status" => "scheduled"],
            ["home_team_code" => "NOR", "away_team_code" => "FRA", "stage" => "group stage", "group" => "I", "match_datetime" => "2026-06-26 15:00:00", "stadium_name" => "Boston Stadium", "status" => "scheduled"],
            ["home_team_code" => "URU", "away_team_code" => "ESP", "stage" => "group stage", "group" => "H", "match_datetime" => "2026-06-26 18:00:00", "stadium_name" => "Estadio Guadalajara", "status" => "scheduled"],
            ["home_team_code" => "CPV", "away_team_code" => "KSA", "stage" => "group stage", "group" => "H", "match_datetime" => "2026-06-26 19:00:00", "stadium_name" => "Houston Stadium", "status" => "scheduled"],
            ["home_team_code" => "EGY", "away_team_code" => "IRN", "stage" => "group stage", "group" => "G", "match_datetime" => "2026-06-26 20:00:00", "stadium_name" => "Seattle Stadium", "status" => "scheduled"],
            ["home_team_code" => "NZL", "away_team_code" => "BEL", "stage" => "group stage", "group" => "G", "match_datetime" => "2026-06-26 20:00:00", "stadium_name" => "BC Place Vancouver", "status" => "scheduled"],
            ["home_team_code" => "PAN", "away_team_code" => "ENG", "stage" => "group stage", "group" => "L", "match_datetime" => "2026-06-27 17:00:00", "stadium_name" => "New York/New Jersey Stadium", "status" => "scheduled"],
            ["home_team_code" => "CRO", "away_team_code" => "GHA", "stage" => "group stage", "group" => "L", "match_datetime" => "2026-06-27 17:00:00", "stadium_name" => "Philadelphia Stadium", "status" => "scheduled"],
            ["home_team_code" => "COD", "away_team_code" => "UZB", "stage" => "group stage", "group" => "K", "match_datetime" => "2026-06-27 19:30:00", "stadium_name" => "Atlanta Stadium", "status" => "scheduled"],
            ["home_team_code" => "COL", "away_team_code" => "POR", "stage" => "group stage", "group" => "K", "match_datetime" => "2026-06-27 19:30:00", "stadium_name" => "Miami Stadium", "status" => "scheduled"],
            ["home_team_code" => "JOR", "away_team_code" => "ARG", "stage" => "group stage", "group" => "J", "match_datetime" => "2026-06-27 21:00:00", "stadium_name" => "Dallas Stadium", "status" => "scheduled"],
            ["home_team_code" => "ALG", "away_team_code" => "AUT", "stage" => "group stage", "group" => "J", "match_datetime" => "2026-06-27 21:00:00", "stadium_name" => "Kansas City Stadium", "status" => "scheduled"],
            ["home_team_code" => "RSA", "away_team_code" => "CAN", "stage" => "round of 32", "group" => null, "match_datetime" => "2026-06-28 12:00:00", "stadium_name" => "Los Angeles Stadium", "status" => "scheduled"],
            ["home_team_code" => "BRA", "away_team_code" => "JPN", "stage" => "round of 32", "group" => null, "match_datetime" => "2026-06-29 12:00:00", "stadium_name" => "Houston Stadium", "status" => "scheduled"],
            ["home_team_code" => "GER", "away_team_code" => "PAR", "stage" => "round of 32", "group" => null, "match_datetime" => "2026-06-29 16:30:00", "stadium_name" => "Boston Stadium", "status" => "scheduled"],
            ["home_team_code" => "NED", "away_team_code" => "MAR", "stage" => "round of 32", "group" => null, "match_datetime" => "2026-06-29 19:00:00", "stadium_name" => "Estadio Monterrey", "status" => "scheduled"],
            ["home_team_code" => "CIV", "away_team_code" => "NOR", "stage" => "round of 32", "group" => null, "match_datetime" => "2026-06-30 12:00:00", "stadium_name" => "Dallas Stadium", "status" => "scheduled"],
            ["home_team_code" => "FRA", "away_team_code" => "SWE", "stage" => "round of 32", "group" => null, "match_datetime" => "2026-06-30 17:00:00", "stadium_name" => "New York/New Jersey Stadium", "status" => "scheduled"],
            ["home_team_code" => "MEX", "away_team_code" => "ECU", "stage" => "round of 32", "group" => null, "match_datetime" => "2026-06-30 19:00:00", "stadium_name" => "Mexico City Stadium", "status" => "scheduled"],
            ["home_team_code" => "ENG", "away_team_code" => "COD", "stage" => "round of 32", "group" => null, "match_datetime" => "2026-07-01 12:00:00", "stadium_name" => "Atlanta Stadium", "status" => "scheduled"],
            ["home_team_code" => "BEL", "away_team_code" => "SEN", "stage" => "round of 32", "group" => null, "match_datetime" => "2026-07-01 13:00:00", "stadium_name" => "Seattle Stadium", "status" => "scheduled"],
            ["home_team_code" => "USA", "away_team_code" => "BIH", "stage" => "round of 32", "group" => null, "match_datetime" => "2026-07-01 17:00:00", "stadium_name" => "San Francisco Bay Area Stadium", "status" => "scheduled"],
            ["home_team_code" => "ESP", "away_team_code" => "AUT", "stage" => "round of 32", "group" => null, "match_datetime" => "2026-07-02 12:00:00", "stadium_name" => "Los Angeles Stadium", "status" => "scheduled"],
            ["home_team_code" => "POR", "away_team_code" => "CRO", "stage" => "round of 32", "group" => null, "match_datetime" => "2026-07-02 19:00:00", "stadium_name" => "Toronto Stadium", "status" => "scheduled"],
            ["home_team_code" => "SUI", "away_team_code" => "ALG", "stage" => "round of 32", "group" => null, "match_datetime" => "2026-07-02 20:00:00", "stadium_name" => "BC Place Vancouver", "status" => "scheduled"],
            ["home_team_code" => "AUS", "away_team_code" => "EGY", "stage" => "round of 32", "group" => null, "match_datetime" => "2026-07-03 13:00:00", "stadium_name" => "Dallas Stadium", "status" => "scheduled"],
            ["home_team_code" => "ARG", "away_team_code" => "CPV", "stage" => "round of 32", "group" => null, "match_datetime" => "2026-07-03 18:00:00", "stadium_name" => "Miami Stadium", "status" => "scheduled"],
            ["home_team_code" => "COL", "away_team_code" => "GHA", "stage" => "round of 32", "group" => null, "match_datetime" => "2026-07-03 20:30:00", "stadium_name" => "Kansas City Stadium", "status" => "scheduled"],
            ["home_team_code" => "CAN", "away_team_code" => "MAR", "stage" => "round of 16", "group" => null, "match_datetime" => "2026-07-04 12:00:00", "stadium_name" => "Houston Stadium", "status" => "scheduled"],
            ["home_team_code" => "PAR", "away_team_code" => "FRA", "stage" => "round of 16", "group" => null, "match_datetime" => "2026-07-04 17:00:00", "stadium_name" => "Philadelphia Stadium", "status" => "scheduled"],
            ["home_team_code" => "BRA", "away_team_code" => "NOR", "stage" => "round of 16", "group" => null, "match_datetime" => "2026-07-05 16:00:00", "stadium_name" => "New York/New Jersey Stadium", "status" => "scheduled"],
            ["home_team_code" => "MEX", "away_team_code" => "ENG", "stage" => "round of 16", "group" => null, "match_datetime" => "2026-07-05 18:00:00", "stadium_name" => "Mexico City Stadium", "status" => "scheduled"],
            ["home_team_code" => "POR", "away_team_code" => "ESP", "stage" => "round of 16", "group" => null, "match_datetime" => "2026-07-06 14:00:00", "stadium_name" => "Dallas Stadium", "status" => "scheduled"],
            ["home_team_code" => "USA", "away_team_code" => "BEL", "stage" => "round of 16", "group" => null, "match_datetime" => "2026-07-06 17:00:00", "stadium_name" => "Seattle Stadium", "status" => "scheduled"],
            ["home_team_code" => "ARG", "away_team_code" => "EGY", "stage" => "round of 16", "group" => null, "match_datetime" => "2026-07-07 12:00:00", "stadium_name" => "Atlanta Stadium", "status" => "scheduled"],
            ["home_team_code" => "SUI", "away_team_code" => "COL", "stage" => "round of 16", "group" => null, "match_datetime" => "2026-07-07 13:00:00", "stadium_name" => "BC Place Vancouver", "status" => "scheduled"],
            ["home_team_code" => "FRA", "away_team_code" => "MAR", "stage" => "quarter final", "group" => null, "match_datetime" => "2026-07-09 16:00:00", "stadium_name" => "Boston Stadium", "status" => "scheduled"],
            ["home_team_code" => "ESP", "away_team_code" => "BEL", "stage" => "quarter final", "group" => null, "match_datetime" => "2026-07-10 12:00:00", "stadium_name" => "Los Angeles Stadium", "status" => "scheduled"],
            ["home_team_code" => "NOR", "away_team_code" => "ENG", "stage" => "quarter final", "group" => null, "match_datetime" => "2026-07-11 17:00:00", "stadium_name" => "Miami Stadium", "status" => "scheduled"],
            ["home_team_code" => "ARG", "away_team_code" => "SUI", "stage" => "quarter final", "group" => null, "match_datetime" => "2026-07-11 20:00:00", "stadium_name" => "Kansas City Stadium", "status" => "scheduled"],
            ["home_team_code" => "FRA", "away_team_code" => "ESP", "stage" => "semi final", "group" => null, "match_datetime" => "2026-07-14 14:00:00", "stadium_name" => "Dallas Stadium", "status" => "scheduled"],
            ["home_team_code" => "ENG", "away_team_code" => "ARG", "stage" => "semi final", "group" => null, "match_datetime" => "2026-07-15 15:00:00", "stadium_name" => "Atlanta Stadium", "status" => "scheduled"],
            ["home_team_code" => "FRA", "away_team_code" => "ENG", "stage" => "third place", "group" => null, "match_datetime" => "2026-07-18 17:00:00", "stadium_name" => "Miami Stadium", "status" => "scheduled"],
            ["home_team_code" => "ESP", "away_team_code" => "ARG", "stage" => "final", "group" => null, "match_datetime" => "2026-07-19 15:00:00", "stadium_name" => "New York/New Jersey Stadium", "status" => "scheduled"]
        ];
        foreach ($fixtures as $i => $fixture) {
            $home_team = $teams->first(fn($team) => $team->code == $fixture['home_team_code']);
            $away_team = $teams->first(fn($team) => $team->code == $fixture['away_team_code']);
            $stadium = $stadiums->first(fn($stadium) => $stadium->name == $fixture['stadium_name']);

            if ($home_team && $away_team && $stadium) {
                $fixture = Fixture::create([
                    'home_team_id' => $home_team->id,
                    'away_team_id' => $away_team->id,
                    'stadium_id' => $stadium->id,
                    'match_datetime' => $fixture['match_datetime'],
                    'stage' => strtoupper($fixture['stage']), 
                ]); 

                $sections = $stadium->sections()->get();
                foreach($sections as $section) { 
                    $price = 0;
                    switch($fixture->stage) {
                        case 'GROUP STAGE':
                            $price = 1000;
                            break;
                        case 'ROUND OF 32':
                            $price = 2000;
                            break;
                        case 'ROUND OF 16':
                            $price = 4000;
                            break;
                        case 'QUARTER FINAL':
                            $price = 8000;
                            break;
                        case 'SEMI FINAL':
                            $price = 10000;
                            break;
                        case 'THIRD PLACE':
                            $price = 8000;
                            break;
                        case 'FINAL':
                            $price = 14000;
                            break;
                    }

                    switch($section->name) {
                        case 'Premium':
                            $price *= 2;
                            break;
                        case 'VIP':
                            $price *= 4;
                            break;
                    }

                    FixtureTicket::create([
                        'fixture_id' => $fixture->id,
                        'stadium_section_id' => $section->id,
                        'price' => $price,
                        'quota' => $section['capacity'],
                        'remaining_quota' => $section['capacity']
                    ]);
                }
            } 
        }  
    }
}
