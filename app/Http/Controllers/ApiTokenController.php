<?php

namespace App\Http\Controllers;

use App\Models\ApiToken;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ApiTokenController extends Controller
{
    public function index()
    {
        $tokens = auth()->user()->apiTokens()->latest()->get();
        
        return Inertia::render('ApiTokens/Index', [
            'tokens' => $tokens
        ]);
    }

    public function create()
    {
        return Inertia::render('ApiTokens/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'token' => 'required|string|max:255',
            'requests_per_minute' => 'required|integer|min:1|max:100',
            'requests_per_day' => 'required|integer|min:1|max:10000',
        ]);

        auth()->user()->apiTokens()->create([
            'name' => $request->name,
            'token' => $request->token,
            'requests_per_minute' => $request->requests_per_minute,
            'requests_per_day' => $request->requests_per_day,
        ]);

        return redirect()->route('api-tokens.index')
            ->with('success', 'Token da API criado com sucesso!');
    }

    public function edit(ApiToken $apiToken)
    {
        $this->authorize('update', $apiToken);
        
        return Inertia::render('ApiTokens/Edit', [
            'token' => $apiToken
        ]);
    }

    public function update(Request $request, ApiToken $apiToken)
    {
        $this->authorize('update', $apiToken);
        
        $request->validate([
            'name' => 'required|string|max:255',
            'token' => 'required|string|max:255',
            'requests_per_minute' => 'required|integer|min:1|max:100',
            'requests_per_day' => 'required|integer|min:1|max:10000',
            'is_active' => 'boolean',
        ]);

        $apiToken->update($request->only([
            'name',
            'token',
            'requests_per_minute',
            'requests_per_day',
            'is_active'
        ]));

        return redirect()->route('api-tokens.index')
            ->with('success', 'Token da API atualizado com sucesso!');
    }

    public function destroy(ApiToken $apiToken)
    {
        $this->authorize('delete', $apiToken);
        
        $apiToken->delete();

        return redirect()->route('api-tokens.index')
            ->with('success', 'Token da API removido com sucesso!');
    }

    public function toggle(ApiToken $apiToken)
    {
        $this->authorize('update', $apiToken);
        
        $apiToken->update([
            'is_active' => !$apiToken->is_active
        ]);

        $status = $apiToken->is_active ? 'ativado' : 'desativado';
        
        return redirect()->route('api-tokens.index')
            ->with('success', "Token da API {$status} com sucesso!");
    }
}
