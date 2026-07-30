<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FixtureTicket extends Model
{
    use HasFactory;
    public $timestamps = false;
    protected $fillable = [
        'fixture_id',
        'stadium_section_id',
        'currency',
        'price',
        'quota',
        'remaining_quota',
    ];

    protected $hidden = [
        'fixture_id',
        'stadium_section_id',
    ];

    public function stadium_section()
    {
        return $this->belongsTo(StadiumSection::class, 'stadium_section_id');
    }

    public function fixture()
    {
        return $this->belongsTo(Fixture::class, 'fixture_id');
    }
}
