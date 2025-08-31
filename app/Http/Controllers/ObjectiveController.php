<?php

namespace App\Http\Controllers;

use App\Models\Objective;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ObjectiveController extends Controller
{
    public function index()
    {
        $objectives = Objective::latest()->get();
        
        return Inertia::render('Objectives/Index', [
            'objectives' => $objectives
        ]);
    }

    public function create()
    {
        return Inertia::render('Objectives/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string|max:500',
            'type' => 'required|in:goals,cards,corners,btts,exact_score',
        ]);

        Objective::create($request->all());

        return redirect()->route('objectives.index')
            ->with('success', 'Objetivo criado com sucesso!');
    }

    public function edit(Objective $objective)
    {
        return Inertia::render('Objectives/Edit', [
            'objective' => $objective
        ]);
    }

    public function update(Request $request, Objective $objective)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string|max:500',
            'type' => 'required|in:goals,cards,corners,btts,exact_score',
            'is_active' => 'boolean',
        ]);

        $objective->update($request->all());

        return redirect()->route('objectives.index')
            ->with('success', 'Objetivo atualizado com sucesso!');
    }

    public function destroy(Objective $objective)
    {
        $objective->delete();

        return redirect()->route('objectives.index')
            ->with('success', 'Objetivo removido com sucesso!');
    }

    public function toggle(Objective $objective)
    {
        $objective->update([
            'is_active' => !$objective->is_active
        ]);

        $status = $objective->is_active ? 'ativado' : 'desativado';
        
        return redirect()->route('objectives.index')
            ->with('success', "Objetivo {$status} com sucesso!");
    }
}
