<?php

namespace Database\Seeders;

use App\Models\Booking;
use App\Models\FixtureTicket;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BookingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = User::where('is_admin', false)->get();

        // create bookings
        foreach(FixtureTicket::all() as $i => $fixture_ticket) {
            $user = fake()->randomElement($users);
            $quantity = 2;
            $subtotal = $fixture_ticket->price * $quantity;
            $service_fee = $subtotal * 0.05;
            $total = $subtotal + $service_fee;
            Booking::create([
                'booking_reference' => 'BK-260825-' . str_pad($i+1, 4, "0", STR_PAD_LEFT), 
                'user_id' => $user->id, 
                'fixture_ticket_id' => $fixture_ticket->id, 
                'quantity' => $quantity, 
                'currency' => $fixture_ticket->currency, 
                'subtotal_amount' => $subtotal, 
                'service_fee' => $service_fee, 
                'total_amount' => $total,
                'payment_expired_at' => '2026-12-12 12:00:00',
                'payment_status' => 'PAID',
                'payment_paid_at' => '2026-08-23 12:00:00'
            ]);
        }

        foreach(FixtureTicket::all() as $i => $fixture_ticket) {
            $user = fake()->randomElement($users);
            $subtotal = $fixture_ticket->price;
            $service_fee = $subtotal * 0.05;
            $total = $subtotal + $service_fee;
            Booking::create([
                'booking_reference' => 'BK-260826-' . str_pad($i+1, 4, "0", STR_PAD_LEFT), 
                'user_id' => $user->id, 
                'fixture_ticket_id' => $fixture_ticket->id, 
                'quantity' => 1, 
                'currency' => $fixture_ticket->currency, 
                'subtotal_amount' => $subtotal, 
                'service_fee' => $service_fee, 
                'total_amount' => $total,
                'payment_expired_at' => '2026-12-12 12:00:00'
            ]);
        } 
    }
}
