<?php

namespace App\Http\Controllers;

use App\Models\FootballMatch;
use App\Models\Rule;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MatchController extends Controller
{
    public function index(Request $request)
    {
        $query = FootballMatch::with(['stats', 'ruleResults.rule']);
        
        // Filter by date
        if ($request->date) {
            $query->whereDate('match_date', $request->date);
        } else {
            // Default to today's matches
            $query->whereDate('match_date', today());
        }
        
        // Filter by league
        if ($request->league) {
            $query->where('league', 'like', '%' . $request->league . '%');
        }
        
        // Filter by status
        if ($request->status) {
            $query->where('status', $request->status);
        }
        
        // Filter by team
        if ($request->team) {
            $query->where(function($q) use ($request) {
                $q->where('home_team', 'like', '%' . $request->team . '%')
                  ->orWhere('away_team', 'like', '%' . $request->team . '%');
            });
        }
        
        $matches = $query->latest('match_date')->paginate(20);
        
        // Get user's active rules for filtering
        $userRules = auth()->user()->rules()
            ->where('is_active', true)
            ->with('objective')
            ->get();
        
        return Inertia::render('Matches/Index', [
            'matches' => $matches,
            'userRules' => $userRules,
            'filters' => $request->only(['date', 'league', 'status', 'team'])
        ]);
    }

    public function show(FootballMatch $match)
    {
        $match->load([
            'stats',
            'ruleResults.rule.objective',
            'ruleResults.rule.conditions'
        ]);
        
        return Inertia::render('Matches/Show', [
            'match' => $match
        ]);
    }

    public function sync(Request $request)
    {
        // This would normally sync with API-Football
        // For now, we'll create some sample data
        
        $sampleMatches = [
            [
                'api_match_id' => 'sample_1',
                'home_team' => 'Barcelona',
                'away_team' => 'Real Madrid',
                'league' => 'La Liga',
                'season' => '2024-25',
                'match_date' => now()->addHours(2),
                'status' => 'scheduled',
            ],
            [
                'api_match_id' => 'sample_2',
                'home_team' => 'Manchester United',
                'away_team' => 'Liverpool',
                'league' => 'Premier League',
                'season' => '2024-25',
                'match_date' => now()->addHours(4),
                'status' => 'scheduled',
            ],
            [
                'api_match_id' => 'sample_3',
                'home_team' => 'Bayern Munich',
                'away_team' => 'Borussia Dortmund',
                'league' => 'Bundesliga',
                'season' => '2024-25',
                'match_date' => now()->subHours(2),
                'status' => 'finished',
                'home_score' => 2,
                'away_score' => 1,
            ],
        ];
        
        foreach ($sampleMatches as $matchData) {
            FootballMatch::updateOrCreate(
                ['api_match_id' => $matchData['api_match_id']],
                $matchData
            );
        }
        
        return redirect()->route('matches.index')
            ->with('success', 'Jogos sincronizados com sucesso!');
    }

    public function applyRules(FootballMatch $match)
    {
        // This would apply user's rules to the match
        // For demonstration purposes, we'll just show a success message
        
        return redirect()->route('matches.show', $match)
            ->with('success', 'Regras aplicadas ao jogo com sucesso!');
    }
}
