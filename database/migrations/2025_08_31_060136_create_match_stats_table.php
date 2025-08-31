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
        Schema::create('match_stats', function (Blueprint $table) {
            $table->id();
            $table->foreignId('match_id')->constrained()->onDelete('cascade');
            
            // Estatísticas básicas
            $table->integer('total_goals')->default(0);
            $table->integer('home_goals')->default(0);
            $table->integer('away_goals')->default(0);
            $table->integer('total_cards')->default(0);
            $table->integer('home_cards')->default(0);
            $table->integer('away_cards')->default(0);
            $table->integer('total_corners')->default(0);
            $table->integer('home_corners')->default(0);
            $table->integer('away_corners')->default(0);
            $table->boolean('both_teams_scored')->default(false);
            
            // Estatísticas avançadas
            $table->decimal('home_possession', 5, 2)->nullable(); // % posse de bola
            $table->decimal('away_possession', 5, 2)->nullable();
            $table->integer('home_shots')->default(0); // chutes
            $table->integer('away_shots')->default(0);
            $table->integer('home_shots_on_target')->default(0); // chutes no gol
            $table->integer('away_shots_on_target')->default(0);
            $table->integer('home_fouls')->default(0); // faltas
            $table->integer('away_fouls')->default(0);
            $table->integer('home_offsides')->default(0); // impedimentos
            $table->integer('away_offsides')->default(0);
            $table->integer('home_passes')->default(0); // passes
            $table->integer('away_passes')->default(0);
            $table->decimal('home_pass_accuracy', 5, 2)->nullable(); // % precisão passes
            $table->decimal('away_pass_accuracy', 5, 2)->nullable();
            $table->integer('home_crosses')->default(0); // cruzamentos
            $table->integer('away_crosses')->default(0);
            $table->integer('home_tackles')->default(0); // desarmes
            $table->integer('away_tackles')->default(0);
            $table->integer('home_saves')->default(0); // defesas do goleiro
            $table->integer('away_saves')->default(0);
            
            // Estatísticas por tempo
            $table->integer('first_half_goals')->default(0);
            $table->integer('second_half_goals')->default(0);
            $table->integer('first_half_corners')->default(0);
            $table->integer('second_half_corners')->default(0);
            $table->integer('first_half_cards')->default(0);
            $table->integer('second_half_cards')->default(0);
            
            // Dados completos da API
            $table->json('detailed_stats')->nullable();
            
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('match_stats');
    }
};
