<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('fixtures', function (Blueprint $table) {
            $table->id();
            $table->foreignId('home_team_id')->constrained('teams');
            $table->foreignId('away_team_id')->constrained('teams');
            $table->enum('stage', ['GROUP STAGE', 'ROUND OF 32', 'ROUND OF 16', 'QUARTER FINAL', 'SEMI FINAL', 'THIRD PLACE', 'FINAL']);
            $table->foreignId('stadium_id')->constrained('stadiums');
            $table->timestamp('match_datetime');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('fixtures');
    }
};
