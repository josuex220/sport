import { Head, Link, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { PageProps } from '@/types';
import { FormEventHandler } from 'react';

interface ApiToken {
    id: number;
    name: string;
    token: string;
    requests_per_minute: number;
    requests_per_day: number;
    is_active: boolean;
}

interface Props extends PageProps {
    token: ApiToken;
}

export default function Edit({ token }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        name: token.name,
        token: token.token,
        requests_per_minute: token.requests_per_minute,
        requests_per_day: token.requests_per_day,
        is_active: token.is_active,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put('/api-tokens/update/'+token.id);
    };

    return (
        <AppLayout>
            <Head title="Editar Token da API" />

            <div className="space-y-6 p-6">
                <div className="flex items-center gap-4">
                    <Link href={'/api-tokens'}>
                        <Button variant="outline" size="sm">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Voltar
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Editar Token da API</h1>
                        <p className="text-muted-foreground">
                            Edite as informações do token da API-Football
                        </p>
                    </div>
                </div>

                <Card className="max-w-2xl">
                    <CardHeader>
                        <CardTitle>Informações do Token</CardTitle>
                        <CardDescription>
                            Atualize as informações do seu token da API-Football
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Nome do Token</Label>
                                <Input
                                    id="name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Ex: Token Principal"
                                    required
                                />
                                {errors.name && (
                                    <p className="text-sm text-red-600">{errors.name}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="token">Token da API</Label>
                                <Input
                                    id="token"
                                    type="text"
                                    value={data.token}
                                    onChange={(e) => setData('token', e.target.value)}
                                    placeholder="Seu token da API-Football"
                                    required
                                />
                                {errors.token && (
                                    <p className="text-sm text-red-600">{errors.token}</p>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="requests_per_minute">Requisições por Minuto</Label>
                                    <Input
                                        id="requests_per_minute"
                                        type="number"
                                        min="1"
                                        max="100"
                                        value={data.requests_per_minute}
                                        onChange={(e) => setData('requests_per_minute', parseInt(e.target.value))}
                                        required
                                    />
                                    {errors.requests_per_minute && (
                                        <p className="text-sm text-red-600">{errors.requests_per_minute}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="requests_per_day">Requisições por Dia</Label>
                                    <Input
                                        id="requests_per_day"
                                        type="number"
                                        min="1"
                                        max="10000"
                                        value={data.requests_per_day}
                                        onChange={(e) => setData('requests_per_day', parseInt(e.target.value))}
                                        required
                                    />
                                    {errors.requests_per_day && (
                                        <p className="text-sm text-red-600">{errors.requests_per_day}</p>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id="is_active"
                                    checked={data.is_active}
                                    onCheckedChange={(checked) => setData('is_active', checked as boolean)}
                                />
                                <Label htmlFor="is_active">Token ativo</Label>
                            </div>

                            <div className="flex gap-2 pt-4">
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Salvando...' : 'Salvar Alterações'}
                                </Button>
                                <Link href={'/api-tokens'}>
                                    <Button type="button" variant="outline">
                                        Cancelar
                                    </Button>
                                </Link>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}

