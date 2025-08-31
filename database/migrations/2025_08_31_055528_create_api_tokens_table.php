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
        Schema::create('api_tokens', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('name');
            $table->string('token');
            $table->integer('requests_per_minute')->default(10);
            $table->integer('requests_per_day')->default(100);
            $table->integer('current_requests_minute')->default(0);
            $table->integer('current_requests_day')->default(0);
            $table->timestamp('last_request_at')->nullable();
            $table->timestamp('minute_reset_at')->nullable();
            $table->timestamp('day_reset_at')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('api_tokens');
    }
};
