import { Head, Link, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { PageProps } from '@/types';
import { FormEventHandler } from 'react';

interface Objective {
    id: number;
    name: string;
    type: string;
}

interface RuleCondition {
    id?: number;
    field: string;
    operator: string;
    value: string;
    logical_operator: string;
}

interface Rule {
    id: number;
    name: string;
    description: string;
    objective_id: number;
    time_range_start: number;
    time_range_end: number;
    is_active: boolean;
    conditions: RuleCondition[];
}

interface Props extends PageProps {
    rule: Rule;
    objectives: Objective[];
}

const fieldOptions = [
    { value: 'total_goals', label: 'Total de Gols' },
    { value: 'home_goals', label: 'Gols Casa' },
    { value: 'away_goals', label: 'Gols Visitante' },
    { value: 'total_cards', label: 'Total de Cartões' },
    { value: 'home_cards', label: 'Cartões Casa' },
    { value: 'away_cards', label: 'Cartões Visitante' },
    { value: 'total_corners', label: 'Total de Escanteios' },
    { value: 'home_corners', label: 'Escanteios Casa' },
    { value: 'away_corners', label: 'Escanteios Visitante' },
];

const operatorOptions = [
    { value: '>', label: 'Maior que (>)' },
    { value: '<', label: 'Menor que (<)' },
    { value: '=', label: 'Igual a (=)' },
    { value: '>=', label: 'Maior ou igual (>=)' },
    { value: '<=', label: 'Menor ou igual (<=)' },
];

export default function Edit({ rule, objectives }: Props) {
    const { data, setData, patch, processing, errors } = useForm({
        name: rule.name,
        description: rule.description || '',
        objective_id: rule.objective_id.toString(),
        time_range_start: rule.time_range_start,
        time_range_end: rule.time_range_end,
        is_active: rule.is_active,
        conditions: rule.conditions.length > 0 ? rule.conditions : [
            {
                field: '',
                operator: '',
                value: '',
                logical_operator: 'AND'
            }
        ]
    });

    const addCondition = () => {
        setData('conditions', [
            ...data.conditions,
            {
                field: '',
                operator: '',
                value: '',
                logical_operator: 'AND'
            }
        ]);
    };

    const removeCondition = (index: number) => {
        const newConditions = data.conditions.filter((_, i) => i !== index);
        setData('conditions', newConditions);
    };

    const updateCondition = (index: number, field: keyof RuleCondition, value: string) => {
        const newConditions = [...data.conditions];
        newConditions[index] = { ...newConditions[index], [field]: value };
        setData('conditions', newConditions);
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        patch(route('rules.update', rule.id));
    };

    return (
        <AppLayout>
            <Head title={`Editar Regra: ${rule.name}`} />

            <div className="space-y-6 p-6">
                <div className="flex items-center gap-4">
                    <Link href={'/rules'}>
                        <Button variant="outline" size="sm">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Voltar
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Editar Regra</h1>
                        <p className="text-muted-foreground">
                            Modifique as configurações da regra
                        </p>
                    </div>
                </div>

                <form onSubmit={submit} className="space-y-6 p-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Informações Básicas</CardTitle>
                            <CardDescription>
                                Defina as informações principais da regra
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Nome da Regra</Label>
                                    <Input
                                        id="name"
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="Ex: Mais de 2.5 gols no primeiro tempo"
                                        required
                                    />
                                    {errors.name && (
                                        <p className="text-sm text-red-600">{errors.name}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="objective_id">Objetivo</Label>
                                    <Select value={data.objective_id} onValueChange={(value) => setData('objective_id', value)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecione o objetivo" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {objectives.map((objective) => (
                                                <SelectItem key={objective.id} value={objective.id.toString()}>
                                                    {objective.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.objective_id && (
                                        <p className="text-sm text-red-600">{errors.objective_id}</p>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Descrição (Opcional)</Label>
                                <Textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    placeholder="Descreva a regra em detalhes"
                                    rows={3}
                                />
                                {errors.description && (
                                    <p className="text-sm text-red-600">{errors.description}</p>
                                )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="time_range_start">Minuto Inicial</Label>
                                    <Input
                                        id="time_range_start"
                                        type="number"
                                        min="0"
                                        max="120"
                                        value={data.time_range_start}
                                        onChange={(e) => setData('time_range_start', parseInt(e.target.value))}
                                    />
                                    {errors.time_range_start && (
                                        <p className="text-sm text-red-600">{errors.time_range_start}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="time_range_end">Minuto Final</Label>
                                    <Input
                                        id="time_range_end"
                                        type="number"
                                        min="0"
                                        max="120"
                                        value={data.time_range_end}
                                        onChange={(e) => setData('time_range_end', parseInt(e.target.value))}
                                    />
                                    {errors.time_range_end && (
                                        <p className="text-sm text-red-600">{errors.time_range_end}</p>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id="is_active"
                                    checked={data.is_active}
                                    onCheckedChange={(checked) => setData('is_active', checked as boolean)}
                                />
                                <Label htmlFor="is_active">Regra ativa</Label>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle>Condições da Regra</CardTitle>
                                    <CardDescription>
                                        Defina as condições que devem ser atendidas
                                    </CardDescription>
                                </div>
                                <Button type="button" variant="outline" onClick={addCondition}>
                                    <Plus className="mr-2 h-4 w-4" />
                                    Adicionar Condição
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {data.conditions.map((condition, index) => (
                                <div key={index} className="border rounded-lg p-4 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <h4 className="font-medium">Condição {index + 1}</h4>
                                        {data.conditions.length > 1 && (
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => removeCondition(index)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                        <div className="space-y-2">
                                            <Label>Campo</Label>
                                            <Select
                                                value={condition.field}
                                                onValueChange={(value) => updateCondition(index, 'field', value)}
                                            >
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Selecione" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {fieldOptions.map((field) => (
                                                        <SelectItem key={field.value} value={field.value}>
                                                            {field.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        <div className="space-y-2">
                                            <Label>Operador</Label>
                                            <Select
                                                value={condition.operator}
                                                onValueChange={(value) => updateCondition(index, 'operator', value)}
                                            >
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Selecione" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {operatorOptions.map((operator) => (
                                                        <SelectItem key={operator.value} value={operator.value}>
                                                            {operator.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        <div className="space-y-2">
                                            <Label>Valor</Label>
                                            <Input
                                                type="text"
                                                value={condition.value}
                                                onChange={(e) => updateCondition(index, 'value', e.target.value)}
                                                placeholder="Ex: 2.5"
                                            />
                                        </div>

                                        {index > 0 && (
                                            <div className="space-y-2">
                                                <Label>Operador Lógico</Label>
                                                <Select
                                                    value={condition.logical_operator}
                                                    onValueChange={(value) => updateCondition(index, 'logical_operator', value)}
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="AND">E (AND)</SelectItem>
                                                        <SelectItem value="OR">OU (OR)</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}

                            {errors.conditions && (
                                <p className="text-sm text-red-600">{errors.conditions}</p>
                            )}
                        </CardContent>
                    </Card>

                    <div className="flex gap-2">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Salvando...' : 'Salvar Alterações'}
                        </Button>
                        <Link href={'/rules'}>
                            <Button type="button" variant="outline">
                                Cancelar
                            </Button>
                        </Link>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}

