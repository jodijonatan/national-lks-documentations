<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Fixture;
use Illuminate\Http\Request;

class FixtureController extends Controller
{
    public function index()
    {
        $fixtures = Fixture::with(['home_team', 'away_team', 'stadium'])
            ->orderBy('match_datetime', 'asc')
            ->get()
            ->makeHidden(['home_team_id', 'away_team_id', 'stadium_id']);

        return response()->json([
            'status' => 'success',
            'message' => 'Fixtures retrieved successfully',
            'data' => [
                'fixtures' => $fixtures
            ]
        ]);
    }

    public function show($id)
    {
        $fixture = Fixture::with(['fixture_tickets.stadium_section', 'home_team', 'away_team', 'stadium'])
            ->find($id);

        if (!$fixture) {
            return response()->json([
                'status' => 'error',
                'message' => 'Fixture not found'
            ], 404);
        }

        $fixture->makeHidden(['home_team_id', 'away_team_id', 'stadium_id']);

        return response()->json([
            'status' => 'success',
            'message' => 'Fixture details retrieved successfully',
            'data' => [
                'fixture' => $fixture
            ]
        ]);
    }
}
