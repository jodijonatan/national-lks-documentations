<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class StadiumSection extends Model
{
    use HasFactory;
    public $timestamps = false;

    protected $fillable = [
        'stadium_id',
        'name',
        'capacity',
    ];

    protected $hidden = [
        'stadium_id',
    ];
}
