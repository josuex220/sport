<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Carbon\Carbon;

class ApiToken extends Model
{
    protected $fillable = [
        'user_id',
        'name',
        'token',
        'requests_per_minute',
        'requests_per_day',
        'current_requests_minute',
        'current_requests_day',
        'last_request_at',
        'minute_reset_at',
        'day_reset_at',
        'is_active',
    ];

    protected $casts = [
        'last_request_at' => 'datetime',
        'minute_reset_at' => 'datetime',
        'day_reset_at' => 'datetime',
        'is_active' => 'boolean',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function canMakeRequest(): bool
    {
        if (!$this->is_active) {
            return false;
        }

        $now = Carbon::now();

        // Reset minute counter if needed
        if ($this->minute_reset_at === null || $now->greaterThan($this->minute_reset_at)) {
            $this->update([
                'current_requests_minute' => 0,
                'minute_reset_at' => $now->copy()->addMinute(),
            ]);
        }

        // Reset day counter if needed
        if ($this->day_reset_at === null || $now->greaterThan($this->day_reset_at)) {
            $this->update([
                'current_requests_day' => 0,
                'day_reset_at' => $now->copy()->addDay(),
            ]);
        }

        return $this->current_requests_minute < $this->requests_per_minute &&
               $this->current_requests_day < $this->requests_per_day;
    }

    public function incrementRequests(): void
    {
        $this->increment('current_requests_minute');
        $this->increment('current_requests_day');
        $this->update(['last_request_at' => Carbon::now()]);
    }
}
