<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    protected $guarded = [];  
    protected $hidden = ['user_id', 'updated_at'];

    public function fixture_ticket() {
        return $this->belongsTo(FixtureTicket::class, 'fixture_ticket_id', 'id');
    }
}
