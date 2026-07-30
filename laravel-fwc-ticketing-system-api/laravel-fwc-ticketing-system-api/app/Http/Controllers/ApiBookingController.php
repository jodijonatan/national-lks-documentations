<?php

namespace App\Http\Controllers;

use App\Jobs\ExpireBookingJob;
use App\Models\Booking;
use App\Models\FixtureTicket; 
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth; 
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;

class ApiBookingController extends Controller
{
    public function index(Request $request) {
        $bookings = Booking::with(['fixture_ticket.fixture.home_team', 'fixture_ticket.fixture.away_team', 'fixture_ticket.fixture.stadium', 'fixture_ticket.stadium_section'])->where('user_id', $request->user()->id)->orderBy('created_at', 'desc')->get();

        return response()->json([
            'status' => 'success',
            'message' => 'Bookings retrieved successfully',
            'data' => [
                'bookings' => $bookings
            ]
        ]);
    }

    public function show(Booking $booking) { 
        
        $booking->fixture_ticket->fixture->home_team;
        $booking->fixture_ticket->fixture->away_team;
        $booking->fixture_ticket->fixture->stadium;
        $booking->fixture_ticket->stadium_section; 

        return response()->json([
            'status' => 'success',
            'message' => 'Booking details retrieved successfully',
            'data' => [
                'booking' => $booking
            ]
        ]);
    }

    public function store(Request $request) {

        // 1. validate bookings
        $validated = $request->validate([
            'fixture_ticket_id' => ['required', 'exists:fixture_tickets,id'],
            'quantity' => ['required', 'numeric', 'min:1'],
        ]);


        $fixture_ticket = FixtureTicket::find($validated['fixture_ticket_id']); 
        
        // 2. validate ticket quota
        if($fixture_ticket->remaining_quota < $validated['quantity']) {
            return response()->json([
                'status' => 'error',
                'message' => 'Not enough quota available'
            ], 409); 
        }  

        // 3. reserve booking quota
        $fixture_ticket->update([
            'remaining_quota' => $fixture_ticket->remaining_quota - $validated['quantity']
        ]); 

        // 4. create booking
        $subtotal = $fixture_ticket->price * $validated['quantity'];
        $expired_at = now('Asia/Jakarta')->addSeconds(30);
        
        $last_booking = Booking::orderBy('id', 'desc')->first();
        $booking_reference = 'BK-' . Carbon::now()->format('ymd') . '-' . str_pad($last_booking ? $last_booking->id + 1 : 1, 4, "0", STR_PAD_LEFT);

        $booking = Booking::create([
            'booking_reference' => $booking_reference,
            'user_id' => Auth::user()->id,
            'subtotal_amount' => $subtotal,
            'service_fee' => $subtotal * (5/100),
            'total_amount' => $subtotal + ( $subtotal * (5/100) ),
            'quantity' => $validated['quantity'],
            'fixture_ticket_id' => $fixture_ticket->id,
            'payment_status' => 'PENDING',
            'payment_expired_at' => $expired_at,
        ]);   

        // 5. 30 seconds to pay
        ExpireBookingJob::dispatch($booking->id)->delay($expired_at);

        return response()->json([
            'status' => 'success',
            'message' => 'Booking created successfully',
            'data' => [
                'booking' => $booking, 
            ]
        ], 201);
    }
}
