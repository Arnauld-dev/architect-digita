<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class EmployeeController extends Controller
{
    //

    /**
     * Liste des employés avec recherche et filtres.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Employee::query()
            ->with(['user', 'assignments.attributeur']);

        // Recherche par nom, prénom, matricule, email ou téléphone
        if ($request->filled('search')) {
            $search = $request->search;

            $query->where(function ($q) use ($search) {
                $q->where('nom', 'like', "%{$search}%")
                    ->orWhere('prenom', 'like', "%{$search}%")
                    ->orWhere('matricule', 'like', "%{$search}%")
                    ->orWhere('email_pro', 'like', "%{$search}%")
                    ->orWhere('telephone_pro', 'like', "%{$search}%");
            });
        }

        // Filtre par fonction
        if ($request->filled('fonction')) {
            $query->where('fonction', $request->fonction);
        }

        // Filtre par département
        if ($request->filled('departement')) {
            $query->where('departement', $request->departement);
        }

        // Filtre par statut
        if ($request->filled('statut')) {
            $query->where('statut', $request->statut);
        }

        $employees = $query
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return response()->json($employees);
    }

    /**
     * Enregistrer un nouvel employé.
     */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'matricule' => [
                'required',
                'string',
                'max:30',
                'unique:employees,matricule',
            ],
            'nom' => ['required', 'string', 'max:255'],
            'prenom' => ['required', 'string', 'max:255'],
            'email_pro' => [
                'nullable',
                'email',
                'max:255',
            ],
            'telephone_pro' => [
                'nullable',
                'string',
                'max:30',
            ],
            'fonction' => [
                'nullable',
                'string',
                'max:100',
            ],
            'departement' => [
                'nullable',
                'string',
                'max:100',
            ],
            'date_entree' => [
                'nullable',
                'date',
            ],
            'statut' => [
                'sometimes',
                'required',
                'in:actif,suspendu,parti',
            ],
            'user_id' => [
                'nullable',
                'integer',
                'exists:users,id',
                'unique:employees,user_id',
                Rule::notIn(
                    \App\Models\User::role('Client')->pluck('id')->toArray()
                ),
            ],
        ]);

        $employee = Employee::create($data);

        return response()->json([
            'message' => 'Employé enregistré avec succès.',
            'employee' => $employee->load('user', 'assignments'),
        ], 201);
    }

    /**
     * Consulter les détails d'un employé.
     */
    public function show(Employee $employee): JsonResponse
    {
        $employee->load([
            'user',
            'assignments.attributeur',
        ]);

        return response()->json([
            'employee' => $employee,
        ]);
    }
    public function update(Request $request, Employee $employee): JsonResponse
    {
        $data = $request->validate([
            'matricule' => [
                'sometimes',
                'required',
                'string',
                'max:30',
                'unique:employees,matricule,' . $employee->id,
            ],
            'nom' => ['sometimes', 'required', 'string', 'max:255'],
            'prenom' => ['sometimes', 'required', 'string', 'max:255'],
            'email_pro' => ['sometimes', 'nullable', 'email', 'max:255'],
            'telephone_pro' => ['sometimes', 'nullable', 'string', 'max:30'],
            'fonction' => ['sometimes', 'nullable', 'string', 'max:100'],
            'departement' => ['sometimes', 'nullable', 'string', 'max:100'],
            'date_entree' => ['sometimes', 'nullable', 'date'],
            'statut' => ['sometimes', 'required', 'in:actif,suspendu,parti'],
        ]);

        $employee->update($data);

        return response()->json([
            'message' => 'Employé modifié avec succès.',
            'employee' => $employee->fresh()->load('user', 'assignments'),
        ]);
    }

    public function destroy(Employee $employee): JsonResponse
    {
        $employee->delete();

        return response()->json([
            'message' => 'Employé supprimé avec succès.',
        ]);
    }
}
