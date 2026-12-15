<?php

namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\Customer;
use App\Models\Employee;
use App\Models\QuoteRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class ReportController extends Controller
{
    /**
     * Statistiques générales avec filtre par période.
     */
    public function summary(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'date_debut' => ['nullable', 'date'],
            'date_fin' => [
                'nullable',
                'date',
                'after_or_equal:date_debut',
            ],
        ]);

        $dateDebut = $validated['date_debut'] ?? null;
        $dateFin = $validated['date_fin'] ?? null;

        $clients = Customer::query();
        $employes = Employee::query();
        $devis = QuoteRequest::query();

        if ($dateDebut) {
            $clients->whereDate('created_at', '>=', $dateDebut);
            $employes->whereDate('created_at', '>=', $dateDebut);
            $devis->whereDate('created_at', '>=', $dateDebut);
        }

        if ($dateFin) {
            $clients->whereDate('created_at', '<=', $dateFin);
            $employes->whereDate('created_at', '<=', $dateFin);
            $devis->whereDate('created_at', '<=', $dateFin);
        }

        return response()->json([
            'filtres' => [
                'date_debut' => $dateDebut,
                'date_fin' => $dateFin,
            ],
            'statistiques' => [
                'nombre_clients' => $clients->count(),
                'nombre_employes' => $employes->count(),
                'nombre_demandes_devis' => $devis->count(),
            ],
        ]);
    }

    /**
     * Rapport journalier des demandes de devis.
     */
    public function daily(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'date_debut' => ['nullable', 'date'],
            'date_fin' => [
                'nullable',
                'date',
                'after_or_equal:date_debut',
            ],
        ]);

        $query = QuoteRequest::query()
            ->selectRaw('DATE(created_at) as date, COUNT(*) as nombre')
            ->groupBy(DB::raw('DATE(created_at)'))
            ->orderBy('date');

        if (!empty($validated['date_debut'])) {
            $query->whereDate(
                'created_at',
                '>=',
                $validated['date_debut']
            );
        }

        if (!empty($validated['date_fin'])) {
            $query->whereDate(
                'created_at',
                '<=',
                $validated['date_fin']
            );
        }

        return response()->json([
            'type' => 'journalier',
            'rapport' => $query->get(),
        ]);
    }

    /**
     * Rapport mensuel des demandes de devis.
     */
    public function monthly(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'date_debut' => ['nullable', 'date'],
            'date_fin' => [
                'nullable',
                'date',
                'after_or_equal:date_debut',
            ],
        ]);

        $query = QuoteRequest::query()
            ->selectRaw(
                "DATE_FORMAT(created_at, '%Y-%m') as mois, COUNT(*) as nombre"
            )
            ->groupBy(DB::raw("DATE_FORMAT(created_at, '%Y-%m')"))
            ->orderBy('mois');

        if (!empty($validated['date_debut'])) {
            $query->whereDate(
                'created_at',
                '>=',
                $validated['date_debut']
            );
        }

        if (!empty($validated['date_fin'])) {
            $query->whereDate(
                'created_at',
                '<=',
                $validated['date_fin']
            );
        }

        return response()->json([
            'type' => 'mensuel',
            'rapport' => $query->get(),
        ]);
    }
    //
}
