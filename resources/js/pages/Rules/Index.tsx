import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trash2, Edit, Power, PowerOff, Plus, Eye } from 'lucide-react';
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
    objective: Objective;
    conditions: RuleCondition[];
    created_at: string;
}

interface Props extends PageProps {
    rules: Rule[];
}

export default function Index({ rules }: Props) {
    const handleDelete = (id: number) => {
        if (confirm('Tem certeza que deseja remover esta regra?')) {
            router.delete(route('rules.destroy', id));
        }
    };

    const handleToggle = (id: number) => {
        router.patch(route('rules.toggle', id));
    };

    return (
        <AppLayout>
            <Head title="Regras" />

            <div className="space-y-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Regras</h1>
                        <p className="text-muted-foreground">
                            Gerencie suas regras de análise de jogos de futebol
                        </p>
                    </div>
                    <Link href={route('rules.create')}>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Criar Regra
                        </Button>
                    </Link>
                </div>

                {rules.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-12">
                            <div className="text-center">
                                <h3 className="text-lg font-semibold">Nenhuma regra encontrada</h3>
                                <p className="text-muted-foreground mb-4">
                                    Crie sua primeira regra para começar a analisar jogos
                                </p>
                                <Link href={route('rules.create')}>
                                    <Button>
                                        <Plus className="mr-2 h-4 w-4" />
                                        Criar Regra
                                    </Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {rules.map((rule) => (
                            <Card key={rule.id}>
                                <CardHeader className="pb-3">
                                    <div className="flex items-center justify-between">
                                        <CardTitle className="text-lg">{rule.name}</CardTitle>
                                        <div className="flex gap-2">
                                            <Badge variant={rule.is_active ? 'default' : 'secondary'}>
                                                {rule.is_active ? 'Ativa' : 'Inativa'}
                                            </Badge>
                                            {rule.source === 'ai' && (
                                                <Badge variant="outline">IA</Badge>
                                            )}
                                        </div>
                                    </div>
                                    <CardDescription>
                                        {rule.description || 'Sem descrição'}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="text-sm">
                                        <p className="text-muted-foreground">Objetivo</p>
                                        <p className="font-medium">{rule.objective.name}</p>
                                    </div>

                                    <div className="text-sm">
                                        <p className="text-muted-foreground">Período</p>
                                        <p className="font-medium">
                                            {rule.time_range_start}' - {rule.time_range_end}'
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <p className="text-muted-foreground">Jogos</p>
                                            <p className="font-medium">{rule.total_matches}</p>
                                        </div>
                                        <div>
                                            <p className="text-muted-foreground">Acertos</p>
                                            <p className="font-medium">{rule.accuracy_rate}%</p>
                                        </div>
                                    </div>

                                    <div className="text-sm">
                                        <p className="text-muted-foreground">Condições</p>
                                        <p className="font-medium">{rule.conditions.length} condição(ões)</p>
                                    </div>

                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleToggle(rule.id)}
                                        >
                                            {rule.is_active ? (
                                                <PowerOff className="h-4 w-4" />
                                            ) : (
                                                <Power className="h-4 w-4" />
                                            )}
                                        </Button>
                                        <Link href={route('rules.show', rule.id)}>
                                            <Button variant="outline" size="sm">
                                                <Eye className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                        <Link href={route('rules.edit', rule.id)}>
                                            <Button variant="outline" size="sm">
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleDelete(rule.id)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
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

