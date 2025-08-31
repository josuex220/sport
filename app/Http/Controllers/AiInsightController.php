<?php

namespace App\Http\Controllers;

use App\Models\Rule;
use App\Models\RuleResult;
use App\Models\FootballMatch;
use Illuminate\Http\Request;

class AiInsightController extends Controller
{
    public function generateInsights(Rule $rule)
    {
        // Buscar resultados da regra com estatísticas detalhadas
        $results = RuleResult::where('rule_id', $rule->id)
            ->with(['match.stats'])
            ->get();

        $correctResults = $results->where('prediction_correct', true);
        $incorrectResults = $results->where('prediction_correct', false);

        $insights = [
            'performance_analysis' => $this->analyzePerformance($rule, $correctResults, $incorrectResults),
            'pattern_analysis' => $this->analyzePatterns($correctResults, $incorrectResults),
            'improvement_suggestions' => $this->generateImprovementSuggestions($rule, $correctResults, $incorrectResults),
            'statistical_insights' => $this->generateStatisticalInsights($correctResults, $incorrectResults),
        ];

        return response()->json($insights);
    }

    private function analyzePerformance($rule, $correctResults, $incorrectResults)
    {
        $totalMatches = $correctResults->count() + $incorrectResults->count();
        
        if ($totalMatches === 0) {
            return [
                'summary' => 'Não há dados suficientes para análise.',
                'recommendations' => ['Aguarde mais jogos para gerar insights precisos.']
            ];
        }

        $accuracy = ($correctResults->count() / $totalMatches) * 100;
        
        $analysis = [
            'summary' => "A regra tem {$accuracy}% de precisão em {$totalMatches} jogos analisados.",
            'strengths' => [],
            'weaknesses' => [],
            'recommendations' => []
        ];

        // Análise de pontos fortes
        if ($accuracy >= 70) {
            $analysis['strengths'][] = 'Alta taxa de acerto geral';
        }
        
        if ($accuracy >= 60 && $accuracy < 70) {
            $analysis['strengths'][] = 'Taxa de acerto moderada com potencial de melhoria';
        }

        // Análise de pontos fracos
        if ($accuracy < 50) {
            $analysis['weaknesses'][] = 'Taxa de acerto abaixo da média';
            $analysis['recommendations'][] = 'Considere revisar as condições da regra';
        }

        return $analysis;
    }

    private function analyzePatterns($correctResults, $incorrectResults)
    {
        $patterns = [
            'correct_patterns' => $this->findCommonPatterns($correctResults),
            'incorrect_patterns' => $this->findCommonPatterns($incorrectResults),
            'insights' => []
        ];

        // Comparar padrões para gerar insights
        if (!empty($patterns['correct_patterns']) && !empty($patterns['incorrect_patterns'])) {
            $patterns['insights'][] = 'Identificados padrões distintos entre acertos e erros';
        }

        return $patterns;
    }

    private function findCommonPatterns($results)
    {
        if ($results->isEmpty()) {
            return [];
        }

        $patterns = [];
        
        // Análise por liga
        $leagueStats = $results->groupBy('match.league')->map(function ($group) {
            return $group->count();
        })->sortDesc();

        if ($leagueStats->isNotEmpty()) {
            $topLeague = $leagueStats->keys()->first();
            $patterns['top_league'] = [
                'name' => $topLeague,
                'count' => $leagueStats->first(),
                'insight' => "Melhor performance na liga: {$topLeague}"
            ];
        }

        // Análise por posse de bola (se disponível)
        $possessionStats = $results->filter(function ($result) {
            return $result->match->stats && $result->match->stats->home_possession;
        });

        if ($possessionStats->isNotEmpty()) {
            $avgHomePossession = $possessionStats->avg('match.stats.home_possession');
            $patterns['possession'] = [
                'avg_home_possession' => round($avgHomePossession, 1),
                'insight' => "Posse de bola média do time da casa: {$avgHomePossession}%"
            ];
        }

        return $patterns;
    }

    private function generateImprovementSuggestions($rule, $correctResults, $incorrectResults)
    {
        $suggestions = [];

        // Análise temporal
        if ($rule->time_range_start === 0 && $rule->time_range_end === 90) {
            $suggestions[] = [
                'type' => 'temporal',
                'title' => 'Refinar período de análise',
                'description' => 'Considere focar em períodos específicos (ex: primeiro tempo, últimos 30 minutos)',
                'priority' => 'medium'
            ];
        }

        // Análise de condições
        if ($rule->conditions->count() === 1) {
            $suggestions[] = [
                'type' => 'conditions',
                'title' => 'Adicionar mais condições',
                'description' => 'Regras com múltiplas condições tendem a ser mais precisas',
                'priority' => 'high'
            ];
        }

        // Análise baseada em erros
        if ($incorrectResults->count() > $correctResults->count()) {
            $suggestions[] = [
                'type' => 'accuracy',
                'title' => 'Revisar critérios da regra',
                'description' => 'A regra está errando mais que acertando. Considere ajustar os valores das condições',
                'priority' => 'high'
            ];
        }

        // Sugestões baseadas em estatísticas avançadas
        $this->addAdvancedStatsSuggestions($suggestions, $correctResults, $incorrectResults);

        return $suggestions;
    }

    private function addAdvancedStatsSuggestions(&$suggestions, $correctResults, $incorrectResults)
    {
        // Análise de posse de bola
        $correctWithPossession = $correctResults->filter(fn($r) => $r->match->stats?->home_possession);
        $incorrectWithPossession = $incorrectResults->filter(fn($r) => $r->match->stats?->home_possession);

        if ($correctWithPossession->isNotEmpty() && $incorrectWithPossession->isNotEmpty()) {
            $correctAvgPossession = $correctWithPossession->avg('match.stats.home_possession');
            $incorrectAvgPossession = $incorrectWithPossession->avg('match.stats.home_possession');
            
            $possessionDiff = abs($correctAvgPossession - $incorrectAvgPossession);
            
            if ($possessionDiff > 10) {
                $suggestions[] = [
                    'type' => 'possession',
                    'title' => 'Considerar posse de bola',
                    'description' => "Há diferença significativa na posse de bola entre acertos ({$correctAvgPossession}%) e erros ({$incorrectAvgPossession}%)",
                    'priority' => 'medium'
                ];
            }
        }

        // Análise de chutes
        $correctWithShots = $correctResults->filter(fn($r) => $r->match->stats?->home_shots);
        $incorrectWithShots = $incorrectResults->filter(fn($r) => $r->match->stats?->home_shots);

        if ($correctWithShots->isNotEmpty() && $incorrectWithShots->isNotEmpty()) {
            $correctAvgShots = $correctWithShots->avg('match.stats.home_shots') + $correctWithShots->avg('match.stats.away_shots');
            $incorrectAvgShots = $incorrectWithShots->avg('match.stats.home_shots') + $incorrectWithShots->avg('match.stats.away_shots');
            
            $shotsDiff = abs($correctAvgShots - $incorrectAvgShots);
            
            if ($shotsDiff > 5) {
                $suggestions[] = [
                    'type' => 'shots',
                    'title' => 'Incluir estatísticas de chutes',
                    'description' => "Jogos com acertos têm média de {$correctAvgShots} chutes vs {$incorrectAvgShots} nos erros",
                    'priority' => 'medium'
                ];
            }
        }
    }

    private function generateStatisticalInsights($correctResults, $incorrectResults)
    {
        $insights = [];

        // Insight sobre horários
        if ($correctResults->isNotEmpty()) {
            $hourlyDistribution = $correctResults->groupBy(function ($result) {
                return date('H', strtotime($result->match->match_date));
            })->map->count()->sortDesc();

            if ($hourlyDistribution->isNotEmpty()) {
                $bestHour = $hourlyDistribution->keys()->first();
                $insights['best_time'] = [
                    'hour' => $bestHour,
                    'count' => $hourlyDistribution->first(),
                    'message' => "Melhor performance em jogos às {$bestHour}h"
                ];
            }
        }

        // Insight sobre dias da semana
        if ($correctResults->isNotEmpty()) {
            $weekdayDistribution = $correctResults->groupBy(function ($result) {
                return date('N', strtotime($result->match->match_date)); // 1 = Monday, 7 = Sunday
            })->map->count()->sortDesc();

            $weekdays = ['', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
            
            if ($weekdayDistribution->isNotEmpty()) {
                $bestDay = $weekdayDistribution->keys()->first();
                $insights['best_weekday'] = [
                    'day' => $weekdays[$bestDay],
                    'count' => $weekdayDistribution->first(),
                    'message' => "Melhor performance em jogos de {$weekdays[$bestDay]}"
                ];
            }
        }

        return $insights;
    }
}
