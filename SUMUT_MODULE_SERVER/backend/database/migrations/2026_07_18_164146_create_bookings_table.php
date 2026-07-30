<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users');
            $table->foreignId('fixture_ticket_id')->constrained('fixture_tickets');
            $table->string('booking_reference', 50)->unique();
            $table->string('currency')->default('USD');
            $table->unsignedTinyInteger('quantity');
            $table->double('subtotal_amount');
            $table->double('service_fee');
            $table->double('total_amount');
            $table->enum('payment_status', ['PENDING', 'PAID', 'EXPIRED'])->default('PENDING');
            $table->timestamp('payment_expired_at')->nullable();
            $table->timestamp('payment_paid_at')->nullable();
            $table->string('payment_method')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
