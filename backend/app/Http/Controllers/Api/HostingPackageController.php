<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\HostingPackage;
use Illuminate\Http\JsonResponse;

class HostingPackageController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => HostingPackage::where('statut', 'publie')
                ->orderBy('ordre')->get(),
        ]);
    }

    public function show(int $id): JsonResponse
    {
        $package = HostingPackage::where('statut', 'publie')->findOrFail($id);

        return response()->json(['data' => $package]);
    }
}
