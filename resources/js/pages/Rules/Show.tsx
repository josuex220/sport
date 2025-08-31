import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Edit, TrendingUp, TrendingDown, Target, Calendar, Clock, Settings } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { PageProps } from '@/types';

interface Objective {
    id: number;
    name: string;
    type: string;
}

interface RuleCondition {
    id: number;
    field: string;
    operator: string;
    value: string;
    logical_operator: string;
}

interface FootballMatch {
    id: number;
    home_team: string;
    away_team: string;
    league: string;
    match_date: string;
    status: string;
    home_score: number | null;
    away_score: number | null;
}

interface RuleResult {
    id: number;
    prediction_correct: boolean;
    prediction_details: string;
    actual_result: string;
    confidence_score: number | null;
    created_at: string;
    match: FootballMatch;
}

interface Rule {
    id: number;
    name: string;
    description: string;
    time_range_start: number;
    time_range_end: number;
    source: string;
    confidence_level: number | null;
    is_active: boolean;
    total_matches: number;
    correct_predictions: number;
    accuracy_rate: number;
    created_at: string;
    objective: Objective;
    conditions: RuleCondition[];
    results: RuleResult[];
}

interface Props extends PageProps {
    rule: Rule;
}

const fieldLabels: Record<string, string> = {
    total_goals: 'Total de Gols',
    home_goals: 'Gols Casa',
    away_goals: 'Gols Visitante',
    total_cards: 'Total de Cartões',
    home_cards: 'Cartões Casa',
    away_cards: 'Cartões Visitante',
    total_corners: 'Total de Escanteios',
    home_corners: 'Escanteios Casa',
    away_corners: 'Escanteios Visitante',
};

export default function Show({ rule }: Props) {
    const incorrectPredictions = rule.total_matches - rule.correct_predictions;
    const errorRate = rule.total_matches > 0 ? ((incorrectPredictions / rule.total_matches) * 100).toFixed(1) : '0';

    // Dados para gráficos simples (usando CSS para visualização)
    const accuracyPercentage = rule.accuracy_rate;
    const errorPercentage = 100 - accuracyPercentage;

    // Estatísticas por mês (simulado)
    const monthlyStats = [
        { month: 'Jan', matches: 12, correct: 8 },
        { month: 'Fev', matches: 15, correct: 11 },
        { month: 'Mar', matches: 18, correct: 14 },
        { month: 'Abr', matches: 20, correct: 16 },
        { month: 'Mai', matches: 22, correct: 18 },
        { month: 'Jun', matches: 25, correct: 20 },
    ];

    return (
        <AppLayout>
            <Head title={`Regra: ${rule.name}`} />

            <div className="space-y-6 p-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href={'/rules'}>
                            <Button variant="outline" size="sm">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Voltar
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">{rule.name}</h1>
                            <p className="text-muted-foreground">
                                Análise detalhada da performance da regra
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Link href={route('rules.edit', rule.id)}>
                            <Button variant="outline">
                                <Edit className="mr-2 h-4 w-4" />
                                Editar
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Informações Básicas */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="flex items-center gap-2">
                                <Settings className="h-5 w-5" />
                                Informações da Regra
                            </CardTitle>
                            <div className="flex gap-2">
                                <Badge variant={rule.is_active ? 'default' : 'secondary'}>
                                    {rule.is_active ? 'Ativa' : 'Inativa'}
                                </Badge>
                                {rule.source === 'ai' && (
                                    <Badge variant="outline">IA</Badge>
                                )}
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <p className="text-sm text-muted-foreground">Objetivo</p>
                                <p className="font-medium">{rule.objective.name}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Período de Análise</p>
                                <p className="font-medium flex items-center gap-1">
                                    <Clock className="h-4 w-4" />
                                    {rule.time_range_start}' - {rule.time_range_end}'
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Criada em</p>
                                <p className="font-medium flex items-center gap-1">
                                    <Calendar className="h-4 w-4" />
                                    {new Date(rule.created_at).toLocaleDateString('pt-BR')}
                                </p>
                            </div>
                        </div>

                        {rule.description && (
                            <div>
                                <p className="text-sm text-muted-foreground">Descrição</p>
                                <p className="font-medium">{rule.description}</p>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Estatísticas Principais */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Total de Jogos</p>
                                    <p className="text-2xl font-bold">{rule.total_matches}</p>
                                </div>
                                <Target className="h-8 w-8 text-blue-500" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Acertos</p>
                                    <p className="text-2xl font-bold text-green-600">{rule.correct_predictions}</p>
                                </div>
                                <TrendingUp className="h-8 w-8 text-green-500" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Erros</p>
                                    <p className="text-2xl font-bold text-red-600">{incorrectPredictions}</p>
                                </div>
                                <TrendingDown className="h-8 w-8 text-red-500" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Taxa de Acerto</p>
                                    <p className="text-2xl font-bold text-blue-600">{rule.accuracy_rate}%</p>
                                </div>
                                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                                    <span className="text-blue-600 font-bold text-sm">%</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Gráfico de Performance */}
                <Card>
                    <CardHeader>
                        <CardTitle>Performance da Regra</CardTitle>
                        <CardDescription>
                            Distribuição de acertos e erros
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Acertos ({rule.correct_predictions})</span>
                                <span className="text-sm text-muted-foreground">{accuracyPercentage}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div
                                    className="bg-green-500 h-3 rounded-full transition-all duration-500"
                                    style={{ width: `${accuracyPercentage}%` }}
                                ></div>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Erros ({incorrectPredictions})</span>
                                <span className="text-sm text-muted-foreground">{errorRate}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div
                                    className="bg-red-500 h-3 rounded-full transition-all duration-500"
                                    style={{ width: `${errorPercentage}%` }}
                                ></div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Performance Mensal */}
                <Card>
                    <CardHeader>
                        <CardTitle>Performance Mensal</CardTitle>
                        <CardDescription>
                            Evolução da performance ao longo dos meses
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {monthlyStats.map((stat, index) => {
                                const monthAccuracy = stat.matches > 0 ? ((stat.correct / stat.matches) * 100).toFixed(1) : '0';
                                return (
                                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                                        <div className="flex items-center gap-4">
                                            <span className="font-medium w-12">{stat.month}</span>
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm text-muted-foreground">
                                                    {stat.correct}/{stat.matches} jogos
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="w-32 bg-gray-200 rounded-full h-2">
                                                <div
                                                    className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                                                    style={{ width: `${monthAccuracy}%` }}
                                                ></div>
                                            </div>
                                            <span className="font-medium w-12 text-right">{monthAccuracy}%</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* Condições da Regra */}
                <Card>
                    <CardHeader>
                        <CardTitle>Condições da Regra</CardTitle>
                        <CardDescription>
                            Critérios definidos para esta regra
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {rule.conditions.map((condition, index) => (
                                <div key={condition.id} className="flex items-center gap-2 p-3 border rounded-lg">
                                    {index > 0 && (
                                        <Badge variant="outline" className="text-xs">
                                            {condition.logical_operator}
                                        </Badge>
                                    )}
                                    <span className="font-medium">
                                        {fieldLabels[condition.field] || condition.field}
                                    </span>
                                    <Badge variant="secondary">
                                        {condition.operator}
                                    </Badge>
                                    <span className="font-medium">
                                        {condition.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Resultados Recentes */}
                {rule.results && rule.results.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Resultados Recentes</CardTitle>
                            <CardDescription>
                                Últimas aplicações da regra em jogos
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {rule.results.slice(0, 10).map((result) => (
                                    <div key={result.id} className="flex items-center justify-between p-3 border rounded-lg">
                                        <div className="flex items-center gap-4">
                                            <Badge variant={result.prediction_correct ? 'default' : 'destructive'}>
                                                {result.prediction_correct ? 'Acerto' : 'Erro'}
                                            </Badge>
                                            <div>
                                                <p className="font-medium">
                                                    {result.match.home_team} vs {result.match.away_team}
                                                </p>
                                                <p className="text-sm text-muted-foreground">
                                                    {result.match.league} • {new Date(result.match.match_date).toLocaleDateString('pt-BR')}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            {result.match.home_score !== null && result.match.away_score !== null && (
                                                <p className="font-medium">
                                                    {result.match.home_score} - {result.match.away_score}
                                                </p>
                                            )}
                                            {result.confidence_score && (
                                                <p className="text-sm text-muted-foreground">
                                                    Confiança: {result.confidence_score}%
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
}

