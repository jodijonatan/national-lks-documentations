<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Illuminate\Http\Request;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;

class ApiWebhookController extends Controller
{
    public function set_payment_paid(Request $request) {
            $request->validate([
                'booking_reference' => ['required', 'exists:bookings,booking_reference'],
                'payment_method' => ['required'],
                'payment_paid_at' => ['required'],
            ]);
        
            $booking = Booking::where('booking_reference', $request->booking_reference)->first();
        
            if($booking->payment_status === 'EXPIRED') {
                throw new BadRequestHttpException('Payment status is expired');
            } else if($booking->payment_status === 'PAID') {
                throw new BadRequestHttpException('Payment status is already paid'); 
            }
        
            $booking->update([
                'payment_status' => 'PAID',
                'payment_method' => $request->payment_method,
                'payment_paid_at' => $request->payment_paid_at,
            ]);  
        
            return response()->json([
                'status' => 'success',
                'message' => 'Webhook triggered successfully',
                'data' => [
                    'booking' => $booking, 
                ]
            ]);
    }
}
