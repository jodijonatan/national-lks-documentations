<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'fixture_ticket_id',
        'booking_reference',
        'currency',
        'quantity',
        'subtotal_amount',
        'service_fee',
        'total_amount',
        'payment_status',
        'payment_expired_at',
        'payment_paid_at',
        'payment_method',
    ];

    protected $hidden = [
        'user_id',
        'updated_at',
    ];

    public function fixture_ticket()
    {
        return $this->belongsTo(FixtureTicket::class, 'fixture_ticket_id');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
