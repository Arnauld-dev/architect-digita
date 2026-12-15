<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\HostingPackage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class HostingPackageController extends Controller
{
    // OFFRES PUBLIQUES

    public function index(): JsonResponse
    {
        return response()->json([
            'data' => HostingPackage::where('statut', 'publie')
                ->orderBy('ordre')
                ->get(),
        ]);
    }

    public function show(int $id): JsonResponse
    {
        $package = HostingPackage::where('statut', 'publie')
            ->findOrFail($id);

        return response()->json(['data' => $package]);
    }

    // ADMINISTRATION

    public function adminIndex(): JsonResponse
    {
        return response()->json([
            'data' => HostingPackage::orderBy('ordre')->paginate(15),
        ]);
    }

    public function adminShow(HostingPackage $hostingPackage): JsonResponse
    {
        return response()->json(['data' => $hostingPackage]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'nom' => ['required', 'string', 'max:255'],
            'prix' => ['nullable', 'integer', 'min:0'],
            'devise' => ['nullable', 'string', 'max:10'],
            'periode' => ['nullable', 'string', 'max:20'],
            'duree' => ['nullable', 'string', 'max:50'],
            'stockage' => ['nullable', 'string', 'max:50'],
            'sites' => ['nullable', 'string', 'max:30'],
            'bases_donnees' => ['nullable', 'string', 'max:30'],
            'domaines' => ['nullable', 'string', 'max:30'],
            'emails' => ['nullable', 'string', 'max:30'],
            'ssl' => ['nullable', 'string', 'max:50'],
            'autres' => ['nullable', 'array'],
            'renouvellement' => ['nullable', 'string'],
            'lien_commande' => [
                'nullable',
                'url',
                'starts_with:https://',
                'max:500',
            ],
            'statut' => [
                'sometimes',
                'required',
                Rule::in(['brouillon', 'publie', 'suspendu', 'archive']),
            ],
            'ordre' => ['nullable', 'integer', 'min:0', 'max:65535'],
        ]);

        $package = HostingPackage::create($data);

        return response()->json([
            'message' => 'Offre d’hébergement créée avec succès.',
            'data' => $package,
        ], 201);
    }

    public function update(
        Request $request,
        HostingPackage $hostingPackage
    ): JsonResponse {
        $data = $request->validate([
            'nom' => ['sometimes', 'required', 'string', 'max:255'],
            'prix' => ['sometimes', 'nullable', 'integer', 'min:0'],
            'devise' => ['sometimes', 'nullable', 'string', 'max:10'],
            'periode' => ['sometimes', 'nullable', 'string', 'max:20'],
            'duree' => ['sometimes', 'nullable', 'string', 'max:50'],
            'stockage' => ['sometimes', 'nullable', 'string', 'max:50'],
            'sites' => ['sometimes', 'nullable', 'string', 'max:30'],
            'bases_donnees' => ['sometimes', 'nullable', 'string', 'max:30'],
            'domaines' => ['sometimes', 'nullable', 'string', 'max:30'],
            'emails' => ['sometimes', 'nullable', 'string', 'max:30'],
            'ssl' => ['sometimes', 'nullable', 'string', 'max:50'],
            'autres' => ['sometimes', 'nullable', 'array'],
            'renouvellement' => ['sometimes', 'nullable', 'string'],
            'lien_commande' => [
                'sometimes',
                'nullable',
                'url',
                'starts_with:https://',
                'max:500',
            ],
            'statut' => [
                'sometimes',
                'required',
                Rule::in(['brouillon', 'publie', 'suspendu', 'archive']),
            ],
            'ordre' => ['sometimes', 'nullable', 'integer', 'min:0', 'max:65535'],
        ]);

        $hostingPackage->update($data);

        return response()->json([
            'message' => 'Offre d’hébergement modifiée avec succès.',
            'data' => $hostingPackage->fresh(),
        ]);
    }

    public function destroy(HostingPackage $hostingPackage): JsonResponse
    {
        $hostingPackage->delete();

        return response()->json([
            'message' => 'Offre d’hébergement supprimée avec succès.',
        ]);
    }

    public function togglePublication(
        HostingPackage $hostingPackage
    ): JsonResponse {
        $hostingPackage->statut =
            $hostingPackage->statut === 'publie' ? 'brouillon' : 'publie';

        $hostingPackage->save();

        return response()->json([
            'message' => 'Statut de publication modifié avec succès.',
            'data' => $hostingPackage,
        ]);
    }
}
