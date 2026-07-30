<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FixtureTicket extends Model
{
    protected $guarded = [];
    public $timestamps = false;
    
    protected $hidden = ['created_at', 'updated_at', 'fixture_id', 'stadium_section_id'];

    public function stadium_section() {
        return $this->belongsTo(StadiumSection::class);
    }

    public function fixture() {
        return $this->belongsTo(Fixture::class);
    }
}
