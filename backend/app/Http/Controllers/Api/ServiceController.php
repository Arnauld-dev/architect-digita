<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ServiceController extends Controller
{
     // SERVICES PUBLICS

    public function index(): JsonResponse
    {
        return response()->json([
            'data' => Service::where('publie', true)
                ->orderBy('ordre')
                ->get(),
        ]);
    }

    public function featured(): JsonResponse
    {
        return response()->json([
            'data' => Service::where('publie', true)
                ->where('a_la_une', true)
                ->orderBy('ordre')
                ->get(),
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $service = Service::where('slug', $slug)
            ->where('publie', true)
            ->firstOrFail();

        return response()->json(['data' => $service]);
    }

    // ADMINISTRATION DES SERVICES

    public function adminIndex(): JsonResponse
    {
        return response()->json([
            'data' => Service::orderBy('ordre')
                ->paginate(15),
        ]);
    }

    public function adminShow(Service $service): JsonResponse
    {
        return response()->json(['data' => $service]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'slug' => ['required', 'string', 'max:255', 'unique:services,slug'],
            'titre' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'details' => ['nullable', 'string'],
            'icone' => ['nullable', 'string', 'max:255'],
            'a_la_une' => ['sometimes', 'boolean'],
            'ordre' => ['sometimes', 'integer', 'min:0', 'max:65535'],
            'publie' => ['sometimes', 'boolean'],
        ]);

        $service = Service::create($data);

        return response()->json([
            'message' => 'Service créé avec succès.',
            'data' => $service,
        ], 201);
    }

    public function update(Request $request, Service $service): JsonResponse
    {
        $data = $request->validate([
            'slug' => [
                'sometimes',
                'required',
                'string',
                'max:255',
                Rule::unique('services', 'slug')->ignore($service->id),
            ],
            'titre' => ['sometimes', 'required', 'string', 'max:255'],
            'description' => ['sometimes', 'nullable', 'string'],
            'details' => ['sometimes', 'nullable', 'string'],
            'icone' => ['sometimes', 'nullable', 'string', 'max:255'],
            'a_la_une' => ['sometimes', 'boolean'],
            'ordre' => ['sometimes', 'integer', 'min:0', 'max:65535'],
            'publie' => ['sometimes', 'boolean'],
        ]);

        $service->update($data);

        return response()->json([
            'message' => 'Service modifié avec succès.',
            'data' => $service->fresh(),
        ]);
    }

    public function destroy(Service $service): JsonResponse
    {
        $service->delete();

        return response()->json([
            'message' => 'Service supprimé avec succès.',
        ]);
    }

    public function togglePublication(Service $service): JsonResponse
    {
        $service->update([
            'publie' => !$service->publie,
        ]);

        return response()->json([
            'message' => $service->publie
                ? 'Service publié avec succès.'
                : 'Service dépublié avec succès.',
            'data' => $service->fresh(),
        ]);
    }
}
