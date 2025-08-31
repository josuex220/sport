<?php

namespace App\Http\Controllers;

use App\Models\Rule;
use App\Models\Objective;
use App\Models\RuleCondition;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RuleController extends Controller
{
    public function index()
    {
        $rules = auth()->user()->rules()
            ->with(['objective', 'conditions'])
            ->latest()
            ->get();
        
        return Inertia::render('Rules/Index', [
            'rules' => $rules
        ]);
    }

    public function create()
    {
        $objectives = Objective::where('is_active', true)->get();
        
        return Inertia::render('Rules/Create', [
            'objectives' => $objectives
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string|max:1000',
            'objective_id' => 'required|exists:objectives,id',
            'time_range_start' => 'required|integer|min:0|max:120',
            'time_range_end' => 'required|integer|min:0|max:120',
            'conditions' => 'required|array|min:1',
            'conditions.*.field' => 'required|string',
            'conditions.*.operator' => 'required|in:>,<,=,>=,<=',
            'conditions.*.value' => 'required|string',
            'conditions.*.logical_operator' => 'required|in:AND,OR',
        ]);

        $rule = auth()->user()->rules()->create([
            'name' => $request->name,
            'description' => $request->description,
            'objective_id' => $request->objective_id,
            'time_range_start' => $request->time_range_start,
            'time_range_end' => $request->time_range_end,
        ]);

        foreach ($request->conditions as $index => $condition) {
            $rule->conditions()->create([
                'field' => $condition['field'],
                'operator' => $condition['operator'],
                'value' => $condition['value'],
                'logical_operator' => $condition['logical_operator'],
                'order' => $index,
            ]);
        }

        return redirect()->route('rules.index')
            ->with('success', 'Regra criada com sucesso!');
    }

    public function show(Rule $rule)
    {
        $this->authorize('view', $rule);
        
        $rule->load(['objective', 'conditions', 'results.match']);
        
        return Inertia::render('Rules/Show', [
            'rule' => $rule
        ]);
    }

    public function edit(Rule $rule)
    {
        $this->authorize('update', $rule);
        
        $objectives = Objective::where('is_active', true)->get();
        $rule->load('conditions');
        
        return Inertia::render('Rules/Edit', [
            'rule' => $rule,
            'objectives' => $objectives
        ]);
    }

    public function update(Request $request, Rule $rule)
    {
        $this->authorize('update', $rule);
        
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string|max:1000',
            'objective_id' => 'required|exists:objectives,id',
            'time_range_start' => 'required|integer|min:0|max:120',
            'time_range_end' => 'required|integer|min:0|max:120',
            'is_active' => 'boolean',
            'conditions' => 'required|array|min:1',
            'conditions.*.field' => 'required|string',
            'conditions.*.operator' => 'required|in:>,<,=,>=,<=',
            'conditions.*.value' => 'required|string',
            'conditions.*.logical_operator' => 'required|in:AND,OR',
        ]);

        $rule->update([
            'name' => $request->name,
            'description' => $request->description,
            'objective_id' => $request->objective_id,
            'time_range_start' => $request->time_range_start,
            'time_range_end' => $request->time_range_end,
            'is_active' => $request->is_active ?? $rule->is_active,
        ]);

        // Remove existing conditions and create new ones
        $rule->conditions()->delete();
        
        foreach ($request->conditions as $index => $condition) {
            $rule->conditions()->create([
                'field' => $condition['field'],
                'operator' => $condition['operator'],
                'value' => $condition['value'],
                'logical_operator' => $condition['logical_operator'],
                'order' => $index,
            ]);
        }

        return redirect()->route('rules.index')
            ->with('success', 'Regra atualizada com sucesso!');
    }

    public function destroy(Rule $rule)
    {
        $this->authorize('delete', $rule);
        
        $rule->delete();

        return redirect()->route('rules.index')
            ->with('success', 'Regra removida com sucesso!');
    }

    public function toggle(Rule $rule)
    {
        $this->authorize('update', $rule);
        
        $rule->update([
            'is_active' => !$rule->is_active
        ]);

        $status = $rule->is_active ? 'ativada' : 'desativada';
        
        return redirect()->route('rules.index')
            ->with('success', "Regra {$status} com sucesso!");
    }
}
