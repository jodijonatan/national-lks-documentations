<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\FixtureTicket;
use Illuminate\Http\Request;
use Carbon\Carbon;

class WebhookController extends Controller
{
    public function paymentPaid(Request $request)
    {
        $request->validate([
            'booking_reference' => 'required|string|exists:bookings,booking_reference',
            'payment_method' => 'required|string',
            'payment_paid_at' => 'required|date',
        ]);

        $booking = Booking::where('booking_reference', $request->booking_reference)->first();

        // Check if booking is expired
        $now = Carbon::now('Asia/Jakarta')->format('Y-m-d H:i:s');
        if ($booking->payment_status === 'PENDING' && $booking->payment_expired_at < $now) {
            // Expire the booking and restore quota
            $booking->payment_status = 'EXPIRED';
            $booking->save();

            $ticket = FixtureTicket::find($booking->fixture_ticket_id);
            if ($ticket) {
                $ticket->remaining_quota += $booking->quantity;
                $ticket->save();
            }
        }

        if ($booking->payment_status !== 'PENDING') {
            return response()->json([
                'status' => 'error',
                'message' => 'Booking is not in pending status'
            ], 400);
        }

        $booking->payment_status = 'PAID';
        $booking->payment_method = $request->payment_method;
        $booking->payment_paid_at = $request->payment_paid_at;
        $booking->save();

        $booking->refresh();

        return response()->json([
            'status' => 'success',
            'message' => 'Webhook triggered successfully',
            'data' => [
                'booking' => $booking
            ]
        ]);
    }
}
