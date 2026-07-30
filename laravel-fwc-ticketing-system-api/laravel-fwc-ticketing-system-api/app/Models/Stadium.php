<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Stadium extends Model
{
    public $timestamps = false;
    
    protected $hidden = ['created_at', 'updated_at'];

    public function sections() {
        return $this->hasMany(StadiumSection::class);
    }
}
