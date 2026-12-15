<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Article::with(['category', 'auteur:id,name'])
            ->where('statut', 'publie')
            ->whereNotNull('publie_le')
            ->where('publie_le', '<=', now());

        if ($request->filled('q')) {
            $term = $request->string('q')->toString();
            $query->where(fn ($q) => $q->where('titre', 'like', "%{$term}%")
                ->orWhere('resume', 'like', "%{$term}%"));
        }

        return response()->json($query->orderByDesc('publie_le')->paginate(10));
    }

    public function show(string $slug): JsonResponse
    {
        $article = Article::with(['category', 'auteur:id,name'])
            ->where('slug', $slug)
            ->where('statut', 'publie')
            ->whereNotNull('publie_le')
            ->where('publie_le', '<=', now())
            ->firstOrFail();

        return response()->json(['data' => $article]);
    }
}
