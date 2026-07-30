<?php

use App\Http\Controllers\ApiAuthController;
use App\Http\Controllers\ApiBookingController;
use App\Http\Controllers\ApiFixtureController;
use App\Http\Controllers\ApiWebhookController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route; 

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('/login', [ApiAuthController::class, 'login']);
Route::post('/register', [ApiAuthController::class, 'register']);

Route::get('/fixtures', [ApiFixtureController::class, 'index']);
Route::get('/fixtures/{fixture}', [ApiFixtureController::class, 'show']);

Route::group(['middleware' => ['auth:sanctum']], function() {
    Route::post('/logout', [ApiAuthController::class, 'logout']);
    Route::apiResource('/bookings', ApiBookingController::class);
}); 

Route::post('/webhook/payment/paid', [ApiWebhookController::class, 'set_payment_paid']); 
