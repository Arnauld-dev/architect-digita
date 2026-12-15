<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Customer;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\Rule;


class CustomerController extends Controller
{
    //
     public function index(Request $request): JsonResponse
    {
        $customers = Customer::query()
            ->with('user')
            ->latest()
            ->paginate(15);

        return response()->json($customers);
    }

    /**
     * Afficher les détails d'un client.
     */
    public function show(Customer $customer): JsonResponse
    {
        $customer->load([
            'user',
            'orders',
            'invoices',
            'learners',
        ]);

        return response()->json([
            'customer' => $customer,
        ]);
    }

/**
 * Enregistrer un nouveau client.
 */
public function store(Request $request): JsonResponse
{
    $data = $request->validate([
        'type' => ['required', Rule::in(['particulier', 'entreprise'])],
        'nom' => ['required', 'string', 'max:150'],
        'email' => ['nullable', 'email', 'max:255', 'unique:customers,email'],
        'telephone' => ['nullable', 'string', 'max:30'],
        'adresse' => ['nullable', 'string', 'max:255'],
    ]);

    $customer = Customer::create($data);

    return response()->json([
        'message' => 'Client enregistré avec succès.',
        'customer' => $customer,
    ], 201);
}

/**
 * Modifier les informations d'un client.
 */
public function update(Request $request, Customer $customer): JsonResponse
{
    $data = $request->validate([
        'type' => ['sometimes', 'required', Rule::in(['particulier', 'entreprise'])],
        'nom' => ['sometimes', 'required', 'string', 'max:150'],
        'email' => [
            'sometimes',
            'nullable',
            'email',
            'max:255',
            Rule::unique('customers', 'email')->ignore($customer->id),
        ],
        'telephone' => ['sometimes', 'nullable', 'string', 'max:30'],
        'adresse' => ['sometimes', 'nullable', 'string', 'max:255'],
    ]);

    $customer->update($data);

    return response()->json([
        'message' => 'Informations du client modifiées avec succès.',
        'customer' => $customer->fresh(),
    ]);
}

/**
 * Supprimer un client (suppression logique).
 */
public function destroy(Customer $customer): JsonResponse
{
    $customer->delete();

    return response()->json([
        'message' => 'Client supprimé avec succès.',
    ]);
}

}
