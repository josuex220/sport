import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trash2, Edit, Power, PowerOff, Plus } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { PageProps } from '@/types';

interface ApiToken {
    id: number;
    name: string;
    token: string;
    requests_per_minute: number;
    requests_per_day: number;
    current_requests_minute: number;
    current_requests_day: number;
    is_active: boolean;
    last_request_at: string | null;
    created_at: string;
}

interface Props extends PageProps {
    tokens: ApiToken[];
}

export default function Index({ tokens }: Props) {
    const handleDelete = (id: number) => {
        if (confirm('Tem certeza que deseja remover este token?')) {
            router.delete('/api-tokens/delete/'+id);
        }
    };

    const handleToggle = (id: number) => {
        router.patch('/api-tokens/'+ id +'/toggle');
    };

    return (
        <AppLayout>
            <Head title="Tokens da API" />

            <div className="space-y-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Tokens da API</h1>
                        <p className="text-muted-foreground">
                            Gerencie seus tokens da API-Football para distribuir as requisições
                        </p>
                    </div>
                    <Link href={'/api-tokens/create'}>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Adicionar Token
                        </Button>
                    </Link>
                </div>

                {tokens.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-12">
                            <div className="text-center">
                                <h3 className="text-lg font-semibold">Nenhum token encontrado</h3>
                                <p className="text-muted-foreground mb-4">
                                    Adicione seu primeiro token da API-Football para começar
                                </p>
                                <Link href={'/api-tokens/create'}>
                                    <Button>
                                        <Plus className="mr-2 h-4 w-4" />
                                        Adicionar Token
                                    </Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {tokens.map((token) => (
                            <Card key={token.id}>
                                <CardHeader className="pb-3">
                                    <div className="flex items-center justify-between">
                                        <CardTitle className="text-lg">{token.name}</CardTitle>
                                        <Badge variant={token.is_active ? 'default' : 'secondary'}>
                                            {token.is_active ? 'Ativo' : 'Inativo'}
                                        </Badge>
                                    </div>
                                    <CardDescription>
                                        Token: {token.token.substring(0, 20)}...
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <p className="text-muted-foreground">Req/min</p>
                                            <p className="font-medium">
                                                {token.current_requests_minute}/{token.requests_per_minute}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-muted-foreground">Req/dia</p>
                                            <p className="font-medium">
                                                {token.current_requests_day}/{token.requests_per_day}
                                            </p>
                                        </div>
                                    </div>

                                    {token.last_request_at && (
                                        <div className="text-sm">
                                            <p className="text-muted-foreground">Última requisição</p>
                                            <p className="font-medium">
                                                {new Date(token.last_request_at).toLocaleString('pt-BR')}
                                            </p>
                                        </div>
                                    )}

                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleToggle(token.id)}
                                        >
                                            {token.is_active ? (
                                                <PowerOff className="h-4 w-4" />
                                            ) : (
                                                <Power className="h-4 w-4" />
                                            )}
                                        </Button>
                                        <Link href={'api-tokens/edit/'+token.id}>
                                            <Button variant="outline" size="sm">
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleDelete(token.id)}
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

