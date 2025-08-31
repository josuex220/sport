import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trash2, Edit, Power, PowerOff, Plus } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { PageProps } from '@/types';

interface Objective {
    id: number;
    name: string;
    description: string;
    type: string;
    is_active: boolean;
    created_at: string;
}

interface Props extends PageProps {
    objectives: Objective[];
}

const objectiveTypeLabels: Record<string, string> = {
    goals: 'Gols',
    cards: 'Cartões',
    corners: 'Escanteios',
    btts: 'Ambas Marcam',
    exact_score: 'Placar Exato'
};

export default function Index({ objectives }: Props) {
    const handleDelete = (id: number) => {
        if (confirm('Tem certeza que deseja remover este objetivo?')) {
            router.delete('/objetives/'+id);
        }
    };

    const handleToggle = (id: number) => {
        router.patch('/objetives/'+id+'/toggle');
    };

    return (
        <AppLayout>
            <Head title="Objetivos" />

            <div className="space-y-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Objetivos</h1>
                        <p className="text-muted-foreground">
                            Gerencie os objetivos disponíveis para suas regras de análise
                        </p>
                    </div>
                    <Link href={'/objectives/create'}>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Adicionar Objetivo
                        </Button>
                    </Link>
                </div>

                {objectives.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-12">
                            <div className="text-center">
                                <h3 className="text-lg font-semibold">Nenhum objetivo encontrado</h3>
                                <p className="text-muted-foreground mb-4">
                                    Adicione seu primeiro objetivo para começar a criar regras
                                </p>
                                <Link href={'/objectives/create'}>
                                    <Button>
                                        <Plus className="mr-2 h-4 w-4" />
                                        Adicionar Objetivo
                                    </Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {objectives.map((objective) => (
                            <Card key={objective.id}>
                                <CardHeader className="pb-3">
                                    <div className="flex items-center justify-between">
                                        <CardTitle className="text-lg">{objective.name}</CardTitle>
                                        <Badge variant={objective.is_active ? 'default' : 'secondary'}>
                                            {objective.is_active ? 'Ativo' : 'Inativo'}
                                        </Badge>
                                    </div>
                                    <CardDescription>
                                        {objective.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="text-sm">
                                        <p className="text-muted-foreground">Tipo</p>
                                        <p className="font-medium">
                                            {objectiveTypeLabels[objective.type] || objective.type}
                                        </p>
                                    </div>

                                    <div className="text-sm">
                                        <p className="text-muted-foreground">Criado em</p>
                                        <p className="font-medium">
                                            {new Date(objective.created_at).toLocaleDateString('pt-BR')}
                                        </p>
                                    </div>

                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleToggle(objective.id)}
                                        >
                                            {objective.is_active ? (
                                                <PowerOff className="h-4 w-4" />
                                            ) : (
                                                <Power className="h-4 w-4" />
                                            )}
                                        </Button>
                                        <Link href={'/objetives/'+objective.id+'/edit'}>
                                            <Button variant="outline" size="sm">
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleDelete(objective.id)}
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

