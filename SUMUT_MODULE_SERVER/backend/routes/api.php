<?php

// use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\FixtureController;
use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\WebhookController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::get('/fixtures', [FixtureController::class, 'index']);
Route::get('/fixtures/{id}', [FixtureController::class, 'show']);

Route::post('/webhook/payment/paid', [WebhookController::class, 'paymentPaid']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::post('/bookings', [BookingController::class, 'store']);
    Route::get('/bookings', [BookingController::class, 'index']);
    Route::get('/bookings/{id}', [BookingController::class, 'show']);
});
