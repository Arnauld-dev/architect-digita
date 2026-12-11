<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\JsonResponse;

class ServiceController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => Service::where('publie', true)->orderBy('ordre')->get(),
        ]);
    }

    public function featured(): JsonResponse
    {
        return response()->json([
            'data' => Service::where('publie', true)
                ->where('a_la_une', true)->orderBy('ordre')->get(),
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $service = Service::where('slug', $slug)
            ->where('publie', true)
            ->firstOrFail();

        return response()->json(['data' => $service]);
    }
}
