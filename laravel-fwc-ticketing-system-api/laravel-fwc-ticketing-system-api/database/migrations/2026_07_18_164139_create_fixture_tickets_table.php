<?php

use App\Models\Fixture;
use App\Models\StadiumSection;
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
        Schema::create('fixture_tickets', function (Blueprint $table) {
            $table->id();

            $table->foreignIdFor(Fixture::class)->constrained()->cascadeOnDelete()->cascadeOnUpdate();
            $table->foreignIdFor(StadiumSection::class)->constrained()->cascadeOnDelete()->cascadeOnUpdate();

            $table->string('currency')->default('USD');
            $table->float('price');
            $table->unsignedInteger('quota');
            $table->unsignedInteger('remaining_quota'); 
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('fixture_tickets');
    }
};
