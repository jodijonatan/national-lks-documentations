<?php

namespace App\Jobs;

use App\Models\Booking;
use App\Models\FixtureTicket;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class ExpireBookingJob implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new job instance.
     */
    public function __construct(public string $booking_id)
    {
        //
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        //
        $booking = Booking::find($this->booking_id);
        if(!$booking) {
            return;
        } 
        if($booking->payment_status === 'PENDING') {
            $ticket = FixtureTicket::find($booking->fixture_ticket_id);
            $ticket->update([
                'remaining_quota' => $ticket->remaining_quota + $booking->quantity,
            ]);
            $booking->update([
                'payment_status' => 'EXPIRED'
            ]); 
        }
    }
}
