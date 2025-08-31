import { Head, Link, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { PageProps } from '@/types';
import { FormEventHandler } from 'react';

export default function Create({}: PageProps) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        token: '',
        requests_per_minute: 10,
        requests_per_day: 100,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/api-tokens');
    };

    return (
        <AppLayout>
            <Head title="Adicionar Token da API" />

            <div className="space-y-6 p-6">
                <div className="flex items-center gap-4">
                    <Link href={'/api-tokens'}>
                        <Button variant="outline" size="sm">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Voltar
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Adicionar Token da API</h1>
                        <p className="text-muted-foreground">
                            Adicione um novo token da API-Football
                        </p>
                    </div>
                </div>

                <Card className="max-w-2xl">
                    <CardHeader>
                        <CardTitle>Informações do Token</CardTitle>
                        <CardDescription>
                            Preencha as informações do seu token da API-Football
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

                            <div className="flex gap-2 pt-4">
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Salvando...' : 'Salvar Token'}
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

