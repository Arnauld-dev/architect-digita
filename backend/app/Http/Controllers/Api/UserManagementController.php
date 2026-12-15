<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Spatie\Permission\Models\Role;
use Illuminate\Support\Facades\Auth;

class UserManagementController extends Controller
{

    /**
     * Afficher la liste des utilisateurs.
     */
    public function index(): JsonResponse
    {
        $users = User::with(['roles', 'employee', 'trainer', 'customer'])
            ->latest()
            ->paginate(15);

        return response()->json($users);
    }

    /**
     * Afficher un utilisateur précis.
     */
    public function show(User $user): JsonResponse
    {
        return response()->json([
            'user' => $user->load('roles', 'employee', 'trainer', 'customer'),
        ]);
    }

    /**
     * Créer un compte utilisateur.
     */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],

            'email' => [
                'required',
                'email',
                'max:255',
                'unique:users,email',
            ],

            'password' => [
                'required',
                'string',
                'min:8',
                'confirmed',
            ],

            'role' => [
                'required',
                'string',
                'not_in:Client',
                Rule::exists('roles', 'name')
                    ->where('guard_name', 'web'),
            ],
        ]);

        $user = DB::transaction(function () use ($data) {

            // Créer le compte utilisateur.
            $user = User::create([
                'name' => $data['name'],
                'email' => $data['email'],
                'password' => $data['password'],
            ]);

            // Attribuer automatiquement le rôle choisi.
            $user->assignRole($data['role']);

            return $user;
        });

        return response()->json([
            'message' => 'Compte  créé avec succès.',
            'user' => $user->load('roles', 'roles.permissions'),
        ], 201);
    }
    /**
     * Modifier les informations d'un utilisateur.
     */
    public function update(Request $request, User $user): JsonResponse
    {
        $data = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'email' => [
                'sometimes',
                'required',
                'email',
                'max:255',
                Rule::unique('users', 'email')->ignore($user->id),
            ],
        ]);

        $user->update($data);


        return response()->json([
            'message' => 'Utilisateur modifié avec succès.',
            'user' => $user->fresh()->load('roles'),
        ]);
    }

    /**
     * Afficher les rôles disponibles.
     */
    public function roles(): JsonResponse
    {
        $roles = Role::where('guard_name', 'web')
            ->with('permissions')
            ->get();

        return response()->json([
            'roles' => $roles,
        ]);
    }

    /**
     * Attribuer ou modifier le rôle d'un utilisateur.
     */
    public function assignRole(Request $request, User $user): JsonResponse
    {
        $data = $request->validate([
            'role' => [
                'required',
                'string',
                Rule::exists('roles', 'name')
                    ->where('guard_name', 'web'),
            ],
        ]);

        // Empêcher l'attribution du rôle Client
        // par la gestion des comptes internes.
        if ($data['role'] === 'Client') {
            return response()->json([
                'message' => 'Le rôle Client est réservé aux inscriptions publiques.',
            ], 422);
        }

        // Remplacer les anciens rôles par le nouveau rôle.
        $user->syncRoles([$data['role']]);

        return response()->json([
            'message' => 'Rôle attribué avec succès.',
            'user' => $user->fresh()->load('roles', 'roles.permissions'),
        ]);
    }


/**
 * Supprimer un utilisateur.
 */
public function destroy(User $user): JsonResponse
{
    // Empêcher la suppression de son propre compte
    if (Auth::check() && Auth::id() == $user->id) {
        return response()->json([
            'message' => 'Vous ne pouvez pas supprimer votre propre compte.'
        ], 422);
    }

    try {
        DB::transaction(function () use ($user) {

            // Supprimer les demandes de devis de cet utilisateur
            DB::table('quote_requests')
                ->where('user_id', $user->id)
                ->delete();

            // Supprimer le compte utilisateur
            $user->delete();
        });

        return response()->json([
            'message' => 'Utilisateur et ses demandes de devis supprimés avec succès.'
        ]);

    } catch (\Illuminate\Database\QueryException $e) {

        return response()->json([
            'message' => 'Impossible de supprimer cet utilisateur car certaines données sont encore associées à son compte.'
        ], 422);
    }
}
    //
}
