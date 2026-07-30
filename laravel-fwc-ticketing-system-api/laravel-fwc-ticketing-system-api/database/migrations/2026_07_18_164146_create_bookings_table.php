<?php

use App\Models\FixtureTicket;
use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->foreignIdFor(User::class)->constrained()->cascadeOnDelete()->cascadeOnUpdate();
            $table->foreignIdFor(FixtureTicket::class)->constrained()->cascadeOnDelete()->cascadeOnUpdate();
            $table->string('booking_reference', 50)->unique();
            $table->string('currency')->default('USD');
            $table->unsignedTinyInteger('quantity');
            $table->float('subtotal_amount'); 
            $table->float('service_fee'); 
            $table->float('total_amount'); 

            $table->enum('payment_status', ['PENDING', 'PAID', 'EXPIRED'])->default('PENDING');  
            $table->timestamp('payment_expired_at')->nullable();
            $table->timestamp('payment_paid_at')->nullable();
            $table->string('payment_method')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
