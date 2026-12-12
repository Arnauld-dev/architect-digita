<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\QuoteRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class QuoteRequestController extends Controller
{
    /**
     * Soumettre une demande de devis.
     */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'nom' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'telephone' => ['required', 'string', 'max:30'],
            'service' => ['required', 'string', 'max:100'],
            'description' => ['required', 'string', 'max:5000'],
            'budget' => ['nullable', 'string', 'max:100'],
        ]);

        $quote = new QuoteRequest();

        $quote->nom = $data['nom'];
        $quote->email = $data['email'];
        $quote->telephone = $data['telephone'];
        $quote->service = $data['service'];
        $quote->description = $data['description'];
        $quote->budget = $data['budget'] ?? null;

        $quote->numero = 'DEV-' . now()->format('Ymd')
            . '-' . Str::upper(Str::random(6));

        $quote->user_id = $request->user()->id;
        $quote->save();
        // Notifier le Super Administrateur et les commerciaux
        $destinataires = User::role([
            'Super Administrateur',
            'Commercial/Boutique'
        ])->get();

        foreach ($destinataires as $destinataire) {
            $destinataire->appNotifications()->create([
                'type' => 'nouvelle_demande_devis',
                'titre' => 'Nouvelle demande de devis',
                'message' => 'Une nouvelle demande de devis '
                    . $quote->numero
                    . ' a été soumise par '
                    . $quote->nom . '.',
                'canal' => 'interne',
            ]);
        }

        return response()->json([
            'message' => 'Votre demande de devis a été envoyée avec succès.',
            'data' => $quote,
        ], 201);
    }

    /**
     * Consulter toutes les demandes reçues.
     * Recherche par numéro, nom ou email.
     * Filtrage par statut.
     */
    public function adminIndex(Request $request): JsonResponse
    {
        $request->validate([
            'search' => ['nullable', 'string', 'max:255'],
            'statut' => [
                'nullable',
                'in:nouveau,en_cours,traite,refuse'
            ],
        ]);

        $quotes = QuoteRequest::with([
            'user:id,name,email',
            'traitePar:id,name,email',
        ])
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->input('search');

                $query->where(function ($q) use ($search) {
                    $q->where('numero', 'like', "%{$search}%")
                        ->orWhere('nom', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                });
            })
            ->when($request->filled('statut'), function ($query) use ($request) {
                $query->where('statut', $request->input('statut'));
            })
            ->latest()
            ->paginate(15);

        return response()->json($quotes);
    }

    /**
     * Consulter les détails d'une demande.
     */
    public function adminShow(QuoteRequest $quoteRequest): JsonResponse
    {
        $quoteRequest->load([
            'user:id,name,email',
            'traitePar:id,name,email',
            'replies.user:id,name,email',
            'statusHistories.user:id,name,email',
        ]);

        return response()->json([
            'data' => $quoteRequest,
        ]);
    }

    /**
     * Attribuer une demande à un commercial.
     */
    public function assign(
        Request $request,
        QuoteRequest $quoteRequest
    ): JsonResponse {
        $data = $request->validate([
            'traite_par' => [
                'required',
                'integer',
                'exists:users,id',
            ],
        ]);

        $commercial = User::findOrFail($data['traite_par']);

        if (!$commercial->hasRole('Commercial/Boutique')) {
            return response()->json([
                'message' => 'Cet utilisateur ne possède pas le rôle Commercial/Boutique.',
            ], 422);
        }

        $quoteRequest->update([
            'traite_par' => $commercial->id,
        ]);

        return response()->json([
            'message' => 'Demande attribuée avec succès.',
            'data' => $quoteRequest->load('traitePar:id,name,email'),
        ]);
    }

    /**
     * Modifier le statut et enregistrer son historique.
     */
    public function updateStatus(
        Request $request,
        QuoteRequest $quoteRequest
    ): JsonResponse {
        $data = $request->validate([
            'statut' => [
                'required',
                'in:nouveau,en_cours,traite,refuse',
            ],
        ]);

        $ancienStatut = $quoteRequest->statut;
        $nouveauStatut = $data['statut'];

        if ($ancienStatut !== $nouveauStatut) {
            $quoteRequest->statusHistories()->create([
                'ancien_statut' => $ancienStatut,
                'nouveau_statut' => $nouveauStatut,
                'user_id' => $request->user()->id,
            ]);

            $quoteRequest->update([
                'statut' => $nouveauStatut,
            ]);
            // Notifier le client du changement de statut
            $quoteRequest->user->appNotifications()->create([
                'type' => 'changement_statut_devis',
                'titre' => 'Mise à jour de votre demande de devis',
                'message' => 'Le statut de votre demande '
                    . $quoteRequest->numero
                    . ' est maintenant : '
                    . $nouveauStatut . '.',
                'canal' => 'interne',
            ]);
        }

        return response()->json([
            'message' => 'Statut de la demande mis à jour.',
            'data' => $quoteRequest->fresh(),
        ]);
    }

    /**
     * Ajouter une réponse ou une proposition commerciale.
     */
    public function storeReply(
        Request $request,
        QuoteRequest $quoteRequest
    ): JsonResponse {
        $data = $request->validate([
            'contenu' => ['required', 'string', 'max:10000'],
        ]);

        $reply = $quoteRequest->replies()->create([
            'user_id' => $request->user()->id,
            'contenu' => $data['contenu'],
        ]);

        return response()->json([
            'message' => 'Réponse ajoutée avec succès.',
            'data' => $reply->load('user:id,name,email'),
        ], 201);
    }

    /**
     * Consulter les demandes du client connecté.
     */
    public function myIndex(Request $request): JsonResponse
    {
        $quotes = $request->user()
            ->quoteRequests()
            ->with('traitePar:id,name,email')
            ->latest()
            ->paginate(15);

        return response()->json($quotes);
    }

    /**
     * Consulter les détails d'une demande personnelle.
     */
    public function myShow(
        Request $request,
        QuoteRequest $quoteRequest
    ): JsonResponse {
        $quote = $request->user()
            ->quoteRequests()
            ->with([
                'traitePar:id,name,email',
                'replies.user:id,name,email',
                'statusHistories.user:id,name,email',
            ])
            ->findOrFail($quoteRequest->id);

        return response()->json([
            'data' => $quote,
        ]);
    }
}
