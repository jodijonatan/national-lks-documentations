<?php

namespace App\Http\Controllers;

use App\Models\Fixture;
use Illuminate\Http\Request;

class ApiFixtureController extends Controller
{
    public function index() {
        $fixtures = Fixture::with(['home_team', 'away_team', 'stadium', 'fixture_tickets.stadium_section'])->orderBy('match_datetime' ,'asc')->get();
        
        return response()->json([
            'status' => 'success',
            'message' => 'fixtures retrieved successfully',
            'data' => [
                'fixtures' => $fixtures,
            ]
        ]);
    }

    public function show(Fixture $fixture) {

        $fixture->home_team;
        $fixture->away_team;
        $fixture->stadium;
        $fixture->fixture_tickets = $fixture->fixture_tickets()->with(['stadium_section'])->get();

        return response()->json([
            'status' => 'success',
            'message' => 'Fixture details retrieved successfully',
            'data' => [
                'fixture' => $fixture,
            ]
        ]);
    }
}
