<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\FixtureTicket;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class BookingController extends Controller
{
    /**
     * Expire all pending bookings that have passed their expiration time.
     * Restores the ticket quota for each expired booking.
     */
    private function expirePendingBookings()
    {
        $now = Carbon::now('Asia/Jakarta')->format('Y-m-d H:i:s');

        $expiredBookings = Booking::where('payment_status', 'PENDING')
            ->where('payment_expired_at', '<', $now)
            ->get();

        foreach ($expiredBookings as $booking) {
            $booking->payment_status = 'EXPIRED';
            $booking->save();

            $ticket = FixtureTicket::find($booking->fixture_ticket_id);
            if ($ticket) {
                $ticket->remaining_quota += $booking->quantity;
                $ticket->save();
            }
        }
    }

    public function store(Request $request)
    {
        $request->validate([
            'fixture_ticket_id' => 'required|exists:fixture_tickets,id',
            'quantity' => 'required|integer|min:1',
        ]);

        // Expire old bookings first
        $this->expirePendingBookings();

        $ticket = FixtureTicket::find($request->fixture_ticket_id);

        if ($ticket->remaining_quota < $request->quantity) {
            return response()->json([
                'status' => 'error',
                'message' => 'Not enough quota available'
            ], 409);
        }

        return DB::transaction(function () use ($request, $ticket) {
            // Reduce quota immediately
            $ticket->remaining_quota -= $request->quantity;
            $ticket->save();

            $subtotal = $ticket->price * $request->quantity;
            $serviceFee = $subtotal * 0.05; // 5% service fee
            $totalAmount = $subtotal + $serviceFee;

            $now = Carbon::now('Asia/Jakarta');
            $expiredAt = $now->copy()->addSeconds(30);

            // Create booking first to get the ID
            $booking = Booking::create([
                'user_id' => $request->user()->id,
                'fixture_ticket_id' => $ticket->id,
                'booking_reference' => '', // temporary, will be updated
                'currency' => $ticket->currency,
                'quantity' => $request->quantity,
                'subtotal_amount' => $subtotal,
                'service_fee' => $serviceFee,
                'total_amount' => $totalAmount,
                'payment_status' => 'PENDING',
                'payment_expired_at' => $expiredAt->format('Y-m-d H:i:s'),
            ]);

            // Generate booking_reference using booking ID: BK-YYMMDD-XXXX
            $bookingReference = 'BK-' . $now->format('ymd') . '-' . str_pad($booking->id, 4, '0', STR_PAD_LEFT);
            $booking->booking_reference = $bookingReference;
            $booking->save();

            // Refresh to get clean data
            $booking->refresh();

            return response()->json([
                'status' => 'success',
                'message' => 'Booking created successfully',
                'data' => [
                    'booking' => $booking
                ]
            ], 201);
        });
    }

    public function index(Request $request)
    {
        // Expire old bookings first
        $this->expirePendingBookings();

        $bookings = Booking::where('user_id', $request->user()->id)
            ->with([
                'fixture_ticket.fixture.home_team',
                'fixture_ticket.fixture.away_team',
                'fixture_ticket.fixture.stadium',
                'fixture_ticket.stadium_section',
            ])
            ->get();

        // Hide FK fields from nested relations
        $bookings->each(function ($booking) {
            if ($booking->fixture_ticket && $booking->fixture_ticket->fixture) {
                $booking->fixture_ticket->fixture->makeHidden(['home_team_id', 'away_team_id', 'stadium_id']);
            }
        });

        return response()->json([
            'status' => 'success',
            'message' => 'Bookings retrieved successfully',
            'data' => [
                'bookings' => $bookings
            ]
        ]);
    }

    public function show(Request $request, $id)
    {
        // Expire old bookings first
        $this->expirePendingBookings();

        $booking = Booking::with([
            'fixture_ticket.fixture.home_team',
            'fixture_ticket.fixture.away_team',
            'fixture_ticket.fixture.stadium',
            'fixture_ticket.stadium_section',
        ])
            ->where('id', $id)
            ->where('user_id', $request->user()->id)
            ->first();

        if (!$booking) {
            return response()->json([
                'status' => 'error',
                'message' => 'Booking not found'
            ], 404);
        }

        // Hide FK fields from nested relations
        if ($booking->fixture_ticket && $booking->fixture_ticket->fixture) {
            $booking->fixture_ticket->fixture->makeHidden(['home_team_id', 'away_team_id', 'stadium_id']);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Booking details retrieved successfully',
            'data' => [
                'booking' => $booking
            ]
        ]);
    }
}
