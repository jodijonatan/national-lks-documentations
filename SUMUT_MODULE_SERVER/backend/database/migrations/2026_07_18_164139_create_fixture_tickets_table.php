<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('fixture_tickets', function (Blueprint $table) {
            $table->id();
            $table->foreignId('fixture_id')->constrained('fixtures');
            $table->foreignId('stadium_section_id')->constrained('stadium_sections');
            $table->string('currency')->default('USD');
            $table->double('price');
            $table->unsignedInteger('quota');
            $table->unsignedInteger('remaining_quota');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('fixture_tickets');
    }
};
