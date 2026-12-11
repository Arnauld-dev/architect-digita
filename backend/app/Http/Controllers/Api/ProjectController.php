<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Project::with('category')->where('publie', true);

        if ($request->filled('category_id')) {
            $query->where('category_id', $request->integer('category_id'));
        }

        return response()->json($query->orderByDesc('date_realisation')->paginate(12));
    }

    public function show(int $id): JsonResponse
    {
        $project = Project::with('category')->where('publie', true)->findOrFail($id);

        return response()->json(['data' => $project]);
    }
}
