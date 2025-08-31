<?php

use App\Http\Controllers\ApiTokenController;
use App\Http\Controllers\ObjectiveController;
use App\Http\Controllers\RuleController;
use App\Http\Controllers\MatchController;
use App\Http\Controllers\AiInsightController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    // API Tokens routes
    Route::resource('api-tokens', ApiTokenController::class);
    Route::patch('api-tokens/{apiToken}/toggle', [ApiTokenController::class, 'toggle'])
        ->name('api-tokens.toggle');

    // Objectives routes
    Route::resource('objectives', ObjectiveController::class);
    Route::patch('objectives/{objective}/toggle', [ObjectiveController::class, 'toggle'])
        ->name('objectives.toggle');

    // Rules routes
    Route::resource('rules', RuleController::class);
    Route::patch('rules/{rule}/toggle', [RuleController::class, 'toggle'])
        ->name('rules.toggle');

    // Matches routes
    Route::resource('matches', MatchController::class)->only(['index', 'show']);
    Route::post('matches/sync', [MatchController::class, 'sync'])
        ->name('matches.sync');
    Route::post('matches/{match}/apply-rules', [MatchController::class, 'applyRules'])
        ->name('matches.apply-rules');

    // AI Insights routes
    Route::get('rules/{rule}/insights', [AiInsightController::class, 'generateInsights'])
        ->name('rules.insights');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
