<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
     public function register(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'telephone' => ['nullable', 'string', 'max:30'],
            'adresse' => ['nullable', 'string', 'max:255'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $user = DB::transaction(function () use ($data) {

            $user = User::create([
                'name' => $data['name'],
                'email' => $data['email'],
                'password' => $data['password'],
            ]);

            // Attribuer automatiquement le rôle Client
            $user->assignRole('Client');

            // Créer la fiche client
            $user->customer()->create([
                'nom' => $data['name'],
                'email' => $data['email'],
                'telephone' => $data['telephone'] ?? null,
                'adresse' => $data['adresse'] ?? null,
                'type' => 'particulier',
            ]);

            return $user;
        });

        $token = $user->createToken('frontend')->plainTextToken;

        return response()->json([
            'message' => 'Compte créé avec succès.',
            'user' => $user->load('customer', 'roles'),
            'token' => $token,
            'token_type' => 'Bearer',
        ], 201);
    }

    public function login(Request $request): JsonResponse
    {
        $data = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        $user = User::where('email', $data['email'])->first();

        if (! $user || ! Hash::check($data['password'], $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Les identifiants fournis sont incorrects.'],
            ]);
        }

        $token = $user->createToken('frontend')->plainTextToken;

        return response()->json([
            'message' => 'Connexion réussie.',
            'user' => $user->load('customer', 'employee', 'trainer', 'roles'),
            'token' => $token,
            'token_type' => 'Bearer',
        ]);
    }

    public function me(Request $request): JsonResponse
    {
        return response()->json([
            'user' => $request->user()->load(
                'customer',
                'employee',
                'trainer',
                'roles'
            ),
        ]);
    }

public function updateProfile(Request $request): JsonResponse
{
    $user = $request->user();

    $data = $request->validate([
        'name' => ['sometimes', 'required', 'string', 'max:255'],
        'email' => [
            'sometimes',
            'required',
            'email',
            'max:255',
            \Illuminate\Validation\Rule::unique('users', 'email')->ignore($user->id),
        ],
        'telephone' => ['sometimes', 'nullable', 'string', 'max:30'],
        'adresse' => ['sometimes', 'nullable', 'string', 'max:255'],
    ]);

    DB::transaction(function () use ($user, $data) {

        // Modifier les informations du compte utilisateur
        $user->update([
            'name' => $data['name'] ?? $user->name,
            'email' => $data['email'] ?? $user->email,
        ]);

        // Modifier uniquement sa propre fiche client
        if ($user->customer) {
            $customerData = [];

            if (array_key_exists('name', $data)) {
                $customerData['nom'] = $data['name'];
            }

            if (array_key_exists('email', $data)) {
                $customerData['email'] = $data['email'];
            }

            if (array_key_exists('telephone', $data)) {
                $customerData['telephone'] = $data['telephone'];
            }

            if (array_key_exists('adresse', $data)) {
                $customerData['adresse'] = $data['adresse'];
            }

            $user->customer->update($customerData);
        }
    });

    return response()->json([
        'message' => 'Profil modifié avec succès.',
        'user' => $user->fresh()->load('customer', 'roles'),
    ]);
}


    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()?->delete();

        return response()->json([
            'message' => 'Déconnexion réussie.',
        ]);
    }


    public function changePassword(Request $request): JsonResponse
{
    $data = $request->validate([
        'current_password' => ['required', 'string', 'current_password:sanctum'],
        'password' => ['required', 'string', 'min:8', 'confirmed', 'different:current_password'],
    ]);

    $user = $request->user();

    $user->update([
        'password' => $data['password'],
    ]);

    // Conserver le token actuel et invalider les autres.
    $currentToken = $user->currentAccessToken();

    if ($currentToken) {
        $user->tokens()
            ->where('id', '!=', $currentToken->id)
            ->delete();
    }

    return response()->json([
        'message' => 'Votre mot de passe a été modifié avec succès.',
    ]);
}
}
