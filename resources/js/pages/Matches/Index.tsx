import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RefreshCw, Eye, Calendar, Filter } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { PageProps } from '@/types';
import { useState } from 'react';

interface MatchStats {
    total_goals: number;
    home_goals: number;
    away_goals: number;
    total_cards: number;
    total_corners: number;
    both_teams_scored: boolean;
}

interface FootballMatch {
    id: number;
    api_match_id: string;
    home_team: string;
    away_team: string;
    league: string;
    season: string;
    match_date: string;
    status: string;
    home_score: number | null;
    away_score: number | null;
    minute: number | null;
    stats: MatchStats | null;
}

interface Rule {
    id: number;
    name: string;
    objective: {
        name: string;
    };
}

interface Props extends PageProps {
    matches: {
        data: FootballMatch[];
        links: any[];
        meta: any;
    };
    userRules: Rule[];
    filters: {
        date?: string;
        league?: string;
        status?: string;
        team?: string;
    };
}

const statusLabels: Record<string, string> = {
    scheduled: 'Agendado',
    live: 'Ao Vivo',
    finished: 'Finalizado',
    cancelled: 'Cancelado'
};

const statusColors: Record<string, string> = {
    scheduled: 'default',
    live: 'destructive',
    finished: 'secondary',
    cancelled: 'outline'
};

export default function Index({ matches, userRules, filters }: Props) {
    const [localFilters, setLocalFilters] = useState(filters);

    const handleSync = () => {
        router.post('/matches/sync');
    };

    const handleFilter = () => {
        router.get('/matches', localFilters, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const clearFilters = () => {
        const clearedFilters = { date: '', league: '', status: '', team: '' };
        setLocalFilters(clearedFilters);
        router.get('/matches', clearedFilters);
    };

    return (
        <AppLayout>
            <Head title="Jogos" />

            <div className="space-y-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Jogos</h1>
                        <p className="text-muted-foreground">
                            Visualize jogos e aplique suas regras de análise
                        </p>
                    </div>
                    <Button onClick={handleSync}>
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Sincronizar Jogos
                    </Button>
                </div>

                {/* Filtros */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Filter className="h-5 w-5" />
                            Filtros
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Data</label>
                                <Input
                                    type="date"
                                    value={localFilters.date || ''}
                                    onChange={(e) => setLocalFilters({...localFilters, date: e.target.value})}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Liga</label>
                                <Input
                                    placeholder="Ex: Premier League"
                                    value={localFilters.league || ''}
                                    onChange={(e) => setLocalFilters({...localFilters, league: e.target.value})}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Status</label>
                                <Select
                                    value={localFilters.status || ''}
                                    onValueChange={(value) => setLocalFilters({...localFilters, status: value})}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Todos" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="">Todos</SelectItem>
                                        <SelectItem value="scheduled">Agendado</SelectItem>
                                        <SelectItem value="live">Ao Vivo</SelectItem>
                                        <SelectItem value="finished">Finalizado</SelectItem>
                                        <SelectItem value="cancelled">Cancelado</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Time</label>
                                <Input
                                    placeholder="Ex: Barcelona"
                                    value={localFilters.team || ''}
                                    onChange={(e) => setLocalFilters({...localFilters, team: e.target.value})}
                                />
                            </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                            <Button onClick={handleFilter}>Aplicar Filtros</Button>
                            <Button variant="outline" onClick={clearFilters}>Limpar</Button>
                        </div>
                    </CardContent>
                </Card>

                {matches.data.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-12">
                            <div className="text-center">
                                <Calendar className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                                <h3 className="text-lg font-semibold">Nenhum jogo encontrado</h3>
                                <p className="text-muted-foreground mb-4">
                                    Sincronize com a API para carregar os jogos
                                </p>
                                <Button onClick={handleSync}>
                                    <RefreshCw className="mr-2 h-4 w-4" />
                                    Sincronizar Jogos
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {matches.data.map((match) => (
                            <Card key={match.id}>
                                <CardContent className="p-6">
                                    <div className="flex items-center justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-4 mb-2">
                                                <div className="text-lg font-semibold">
                                                    {match.home_team} vs {match.away_team}
                                                </div>
                                                <Badge variant={statusColors[match.status] as any}>
                                                    {statusLabels[match.status]}
                                                </Badge>
                                            </div>

                                            <div className="flex items-center gap-6 text-sm text-muted-foreground">
                                                <span>{match.league}</span>
                                                <span>{new Date(match.match_date).toLocaleString('pt-BR')}</span>
                                                {match.home_score !== null && match.away_score !== null && (
                                                    <span className="font-semibold text-foreground">
                                                        {match.home_score} - {match.away_score}
                                                    </span>
                                                )}
                                                {match.minute && (
                                                    <span>{match.minute}'</span>
                                                )}
                                            </div>

                                            {match.stats && (
                                                <div className="flex items-center gap-6 mt-2 text-sm">
                                                    <span>Gols: {match.stats.total_goals}</span>
                                                    <span>Cartões: {match.stats.total_cards}</span>
                                                    <span>Escanteios: {match.stats.total_corners}</span>
                                                    {match.stats.both_teams_scored && (
                                                        <Badge variant="outline">Ambas Marcaram</Badge>
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex gap-2">
                                            <Link href={'/matches/show/'+match.id}>
                                                <Button variant="outline" size="sm">
                                                    <Eye className="h-4 w-4" />
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}

