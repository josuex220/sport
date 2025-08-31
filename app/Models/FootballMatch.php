<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\HasMany;

class FootballMatch extends Model
{
    protected $table = 'matches';

    protected $fillable = [
        'api_match_id',
        'home_team',
        'away_team',
        'league',
        'season',
        'match_date',
        'status',
        'home_score',
        'away_score',
        'minute',
        'api_data',
    ];

    protected $casts = [
        'match_date' => 'datetime',
        'api_data' => 'array',
    ];

    public function stats(): HasOne
    {
        return $this->hasOne(MatchStats::class, 'match_id');
    }

    public function ruleResults(): HasMany
    {
        return $this->hasMany(RuleResult::class, 'match_id');
    }

    public function notifications(): HasMany
    {
        return $this->hasMany(Notification::class, 'match_id');
    }
}
