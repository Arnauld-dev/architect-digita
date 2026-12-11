<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Program;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProgramController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Program::query()
            ->where('statut', 'publie')
            ->with(['modules', 'sessions' => function ($sessions) {
                $sessions->whereIn('statut', ['ouverte', 'complete', 'en_cours'])
                    ->orderBy('date_debut');
            }]);

        if ($request->filled('domaine')) {
            $query->where('domaine', $request->string('domaine')->toString());
        }

        if ($request->filled('niveau')) {
            $query->where('niveau', $request->string('niveau')->toString());
        }

        return response()->json($query->latest()->paginate(12));
    }

    public function show(string $code): JsonResponse
    {
        $program = Program::with([
            'modules',
            'sessions' => fn ($sessions) => $sessions
                ->whereIn('statut', ['ouverte', 'complete', 'en_cours'])
                ->orderBy('date_debut'),
        ])->where('code', $code)->where('statut', 'publie')->firstOrFail();

        return response()->json(['data' => $program]);
    }
}
