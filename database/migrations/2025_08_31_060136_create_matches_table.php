<?php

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
        Schema::create('matches', function (Blueprint $table) {
            $table->id();
            $table->string('api_match_id')->unique();
            $table->string('home_team');
            $table->string('away_team');
            $table->string('league');
            $table->string('season');
            $table->datetime('match_date');
            $table->string('status'); // 'scheduled', 'live', 'finished', 'cancelled'
            $table->integer('home_score')->nullable();
            $table->integer('away_score')->nullable();
            $table->integer('minute')->nullable();
            $table->json('api_data')->nullable(); // store full API response
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('matches');
    }
};
