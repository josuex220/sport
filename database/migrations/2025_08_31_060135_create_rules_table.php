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
        Schema::create('rules', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('objective_id')->constrained()->onDelete('cascade');
            $table->string('name');
            $table->text('description')->nullable();
            $table->integer('time_range_start')->default(0); // minutes
            $table->integer('time_range_end')->default(90); // minutes
            $table->string('source')->default('manual'); // 'manual' or 'ai'
            $table->decimal('confidence_level', 5, 2)->nullable(); // for AI rules
            $table->boolean('is_active')->default(true);
            $table->integer('total_matches')->default(0);
            $table->integer('correct_predictions')->default(0);
            $table->decimal('accuracy_rate', 5, 2)->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rules');
    }
};
