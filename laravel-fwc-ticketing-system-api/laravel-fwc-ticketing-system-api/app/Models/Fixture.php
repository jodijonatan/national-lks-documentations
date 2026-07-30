<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Fixture extends Model
{
    protected $hidden = ['home_team_id', 'away_team_id', 'stadium_id'];
    public $timestamps = false;
    
    public function home_team() {
        return $this->belongsTo(Team::class, 'home_team_id');
    }

    public function away_team() {
        return $this->belongsTo(Team::class, 'away_team_id');
    }

    public function stadium() {
        return $this->belongsTo(Stadium::class, 'stadium_id');
    } 

    public function fixture_tickets() {
        return $this->hasMany(FixtureTicket::class);
    }
}
