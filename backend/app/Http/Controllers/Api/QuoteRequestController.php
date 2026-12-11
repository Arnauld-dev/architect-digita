<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\QuoteRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class QuoteRequestController extends Controller
{
     public function store(Request $request): JsonResponse
    {
        // 1. Validation des données
        $data = $request->validate([
            'nom' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'telephone' => ['required', 'string', 'max:30'],
            'service' => ['required', 'string', 'max:100'],
            'description' => ['required', 'string', 'max:5000'],
            'budget' => ['nullable', 'string', 'max:100'],
        ]);

        // 2. Création de la demande
        $quote = new QuoteRequest();

        $quote->nom = $data['nom'];
        $quote->email = $data['email'];
        $quote->telephone = $data['telephone'];
        $quote->service = $data['service'];
        $quote->description = $data['description'];
        $quote->budget = $data['budget'] ?? null;

        // 3. Informations générées par le serveur
        $quote->numero = 'DEV-' . now()->format('Ymd')
            . '-' . Str::upper(Str::random(6));

        $quote->user_id = $request->user()?->id;

        // 4. Enregistrement
        $quote->save();

        // 5. Réponse JSON
        return response()->json([
            'message' => 'Votre demande de devis a été envoyée avec succès.',
            'data' => $quote,
        ], 201);
    }
}
