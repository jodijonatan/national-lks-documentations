<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StadiumSection extends Model
{
    public $timestamps = false;
    
    protected $hidden = ['created_at', 'updated_at', 'stadium_id'];

    public function stadium() {
        return $this->belongsTo(Stadium::class);
    }
}
