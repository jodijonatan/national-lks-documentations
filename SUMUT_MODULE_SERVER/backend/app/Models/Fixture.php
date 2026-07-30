<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Carbon\Carbon;

class Fixture extends Model
{
    use HasFactory;
    public $timestamps = false;
    protected $fillable = [
        'home_team_id',
        'away_team_id',
        'stage',
        'stadium_id',
        'match_datetime',
    ];

    /**
     * Convert match_datetime from UTC (stored in DB) to Asia/Jakarta timezone.
     */
    public function getMatchDatetimeAttribute($value)
    {
        return Carbon::parse($value, 'UTC')->setTimezone('Asia/Jakarta')->format('Y-m-d H:i:s');
    }

    public function home_team()
    {
        return $this->belongsTo(Team::class, 'home_team_id');
    }

    public function away_team()
    {
        return $this->belongsTo(Team::class, 'away_team_id');
    }

    public function stadium()
    {
        return $this->belongsTo(Stadium::class, 'stadium_id');
    }

    public function fixture_tickets()
    {
        return $this->hasMany(FixtureTicket::class, 'fixture_id');
    }
}
