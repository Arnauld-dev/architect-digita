<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Product::query()
            ->with('category')
            ->where('statut', 'publie')
            ->where('disponible', true);

        if ($request->filled('q')) {
            $term = $request->string('q')->toString();
            $query->where(fn ($q) => $q->where('nom', 'like', "%{$term}%")
                ->orWhere('description', 'like', "%{$term}%"));
        }

        if ($request->filled('category_id')) {
            $query->where('category_id', $request->integer('category_id'));
        }

        if ($request->filled('min_prix')) {
            $query->where('prix', '>=', $request->integer('min_prix'));
        }

        if ($request->filled('max_prix')) {
            $query->where('prix', '<=', $request->integer('max_prix'));
        }

        return response()->json($query->orderByDesc('created_at')->paginate(12));
    }

    public function show(string $slug): JsonResponse
    {
        $product = Product::with('category')
            ->where('slug', $slug)
            ->where('statut', 'publie')
            ->where('disponible', true)
            ->firstOrFail();

        return response()->json(['data' => $product]);
    }
}
