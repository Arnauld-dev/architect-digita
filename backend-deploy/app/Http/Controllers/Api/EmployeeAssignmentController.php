<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\EmployeeAssignment;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class EmployeeAssignmentController extends Controller
{
    //

    /**
     * Afficher les affectations d'un employé.
     */
    public function index(Employee $employee): JsonResponse
    {
        $assignments = $employee->assignments()
            ->with('attributeur:id,name,email')
            ->latest()
            ->get();

        return response()->json([
            'employee' => $employee,
            'assignments' => $assignments,
        ]);
    }

    /**
     * Attribuer une responsabilité à un employé.
     */
    public function store(Request $request, Employee $employee): JsonResponse
    {
        $data = $request->validate([
            'responsabilite' => [
                'required',
                'string',
                'max:50',
            ],
            'date_debut' => [
                'required',
                'date',
            ],
            'date_fin' => [
                'nullable',
                'date',
                'after_or_equal:date_debut',
            ],
        ]);

        $assignment = $employee->assignments()->create([
            'responsabilite' => $data['responsabilite'],
            'date_debut' => $data['date_debut'],
            'date_fin' => $data['date_fin'] ?? null,
            'attribue_par' => $request->user()->id,
        ]);

        return response()->json([
            'message' => 'Responsabilité attribuée avec succès.',
            'assignment' => $assignment->load('attributeur:id,name,email'),
        ], 201);
    }

    /**
     * Modifier une affectation.
     */
    public function update(
        Request $request,
        EmployeeAssignment $employeeAssignment
    ): JsonResponse {
        $data = $request->validate([
            'responsabilite' => [
                'sometimes',
                'required',
                'string',
                'max:50',
            ],
            'date_debut' => [
                'sometimes',
                'required',
                'date',
            ],
            'date_fin' => [
                'sometimes',
                'nullable',
                'date',
            ],
        ]);

        $dateDebut = $data['date_debut']
            ?? $employeeAssignment->date_debut->toDateString();

        $dateFin = array_key_exists('date_fin', $data)
            ? $data['date_fin']
            : $employeeAssignment->date_fin?->toDateString();

        if ($dateFin !== null && $dateFin < $dateDebut) {
            return response()->json([
                'message' => 'La date de fin doit être égale ou postérieure à la date de début.',
            ], 422);
        }

        $employeeAssignment->update($data);

        return response()->json([
            'message' => 'Affectation modifiée avec succès.',
            'assignment' => $employeeAssignment->fresh()
                ->load('employee', 'attributeur:id,name,email'),
        ]);
    }

    /**
     * Supprimer une affectation.
     */
    public function destroy(
        EmployeeAssignment $employeeAssignment
    ): JsonResponse {
        $employeeAssignment->delete();

        return response()->json([
            'message' => 'Affectation supprimée avec succès.',
        ]);
    }
}
