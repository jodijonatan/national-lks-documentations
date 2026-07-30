<?php

namespace Database\Seeders;

use App\Models\Team;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TeamSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $teams = [
            ["name" => "Algeria", "code" => "ALG", "flag" => "🇩🇿"],    
            ["name" => "Argentina", "code" => "ARG", "flag" => "🇦🇷"],
            ["name" => "Australia", "code" => "AUS", "flag" => "🇦🇺"],
            ["name" => "Austria", "code" => "AUT", "flag" => "🇦🇹"],
            ["name" => "Belgium", "code" => "BEL", "flag" => "🇧🇪"],
            ["name" => "Bosnia and Herzegovina", "code" => "BIH", "flag" => "🇧🇦"],
            ["name" => "Brazil", "code" => "BRA", "flag" => "🇧🇷"],
            ["name" => "Canada", "code" => "CAN", "flag" => "🇨🇦"],
            ["name" => "Cape Verde", "code" => "CPV", "flag" => "🇨🇻"],
            ["name" => "Colombia", "code" => "COL", "flag" => "🇨🇴"],
            ["name" => "Croatia", "code" => "CRO", "flag" => "🇭🇷"],
            ["name" => "Curacao", "code" => "CUW", "flag" => "🇨🇼"],
            ["name" => "Czechia", "code" => "CZE", "flag" => "🇨🇿"],
            ["name" => "DR Congo", "code" => "COD", "flag" => "🇨🇩"],
            ["name" => "Ecuador", "code" => "ECU", "flag" => "🇪🇨"],
            ["name" => "Egypt", "code" => "EGY", "flag" => "🇪🇬"],
            ["name" => "England", "code" => "ENG", "flag" => "🏴󠁧󠁢󠁥󠁮󠁧󠁿"],
            ["name" => "France", "code" => "FRA", "flag" => "🇫🇷"],
            ["name" => "Germany", "code" => "GER", "flag" => "🇩🇪"],
            ["name" => "Ghana", "code" => "GHA", "flag" => "🇬🇭"],
            ["name" => "Haiti", "code" => "HAI", "flag" => "🇭🇹"],
            ["name" => "Iran", "code" => "IRN", "flag" => "🇮🇷"],
            ["name" => "Iraq", "code" => "IRQ", "flag" => "🇮🇶"],
            ["name" => "Ivory Coast", "code" => "CIV", "flag" => "🇨🇮"],
            ["name" => "Japan", "code" => "JPN", "flag" => "🇯🇵"],
            ["name" => "Jordan", "code" => "JOR", "flag" => "🇯🇴"],
            ["name" => "Mexico", "code" => "MEX", "flag" => "🇲🇽"],
            ["name" => "Morocco", "code" => "MAR", "flag" => "🇲🇦"],
            ["name" => "Netherlands", "code" => "NED", "flag" => "🇳🇱"],
            ["name" => "New Zealand", "code" => "NZL", "flag" => "🇳🇿"],
            ["name" => "Norway", "code" => "NOR", "flag" => "🇳🇴"],
            ["name" => "Panama", "code" => "PAN", "flag" => "🇵🇦"],
            ["name" => "Paraguay", "code" => "PAR", "flag" => "🇵🇾"],
            ["name" => "Portugal", "code" => "POR", "flag" => "🇵🇹"],
            ["name" => "Qatar", "code" => "QAT", "flag" => "🇶🇦"],
            ["name" => "Saudi Arabia", "code" => "KSA", "flag" => "🇸🇦"],
            ["name" => "Scotland", "code" => "SCO", "flag" => "🏴󠁧󠁢󠁳󠁣󠁴󠁿"],
            ["name" => "Senegal", "code" => "SEN", "flag" => "🇸🇳"],
            ["name" => "South Africa", "code" => "RSA", "flag" => "🇿🇦"],
            ["name" => "South Korea", "code" => "KOR", "flag" => "🇰🇷"],
            ["name" => "Spain", "code" => "ESP", "flag" => "🇪🇸"],
            ["name" => "Sweden", "code" => "SWE", "flag" => "🇸🇪"],
            ["name" => "Switzerland", "code" => "SUI", "flag" => "🇨🇭"],
            ["name" => "Tunisia", "code" => "TUN", "flag" => "🇹🇳"],
            ["name" => "Turkey", "code" => "TUR", "flag" => "🇹🇷"],
            ["name" => "United States", "code" => "USA", "flag" => "🇺🇸"],
            ["name" => "Uruguay", "code" => "URU", "flag" => "🇺🇾"],
            ["name" => "Uzbekistan", "code" => "UZB", "flag" => "🇺🇿"],
        ]; 
        foreach ($teams as $team) {
            Team::create($team);
        }
    }
}
