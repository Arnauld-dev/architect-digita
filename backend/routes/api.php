<?php

use App\Http\Controllers\Api\ArticleController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\HostingPackageController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\ProgramController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\QuoteRequestController;
use App\Http\Controllers\Api\ServiceController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\UserManagementController;

// Authentification
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});

// Contenu public du site
Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{slug}', [ProductController::class, 'show']);

Route::get('/services', [ServiceController::class, 'index']);
Route::get('/services/featured', [ServiceController::class, 'featured']);
Route::get('/services/{slug}', [ServiceController::class, 'show']);

Route::get('/programs', [ProgramController::class, 'index']);
Route::get('/programs/{code}', [ProgramController::class, 'show']);

Route::get('/projects', [ProjectController::class, 'index']);
Route::get('/projects/{id}', [ProjectController::class, 'show']);

Route::get('/articles', [ArticleController::class, 'index']);
Route::get('/articles/{slug}', [ArticleController::class, 'show']);

Route::get('/hosting-packages', [HostingPackageController::class, 'index']);
Route::get('/hosting-packages/{id}', [HostingPackageController::class, 'show']);

// Demandes de devis
Route::middleware('auth:sanctum')->post('/quote-requests', [QuoteRequestController::class, 'store']);


// Administration des utilisateurs
Route::middleware(['auth:sanctum', 'role:Super Administrateur'])
    ->prefix('admin')
    ->group(function () {

        Route::get('/users', [UserManagementController::class, 'index']);
        Route::get('/users/{user}', [UserManagementController::class, 'show']);
        Route::post('/users', [UserManagementController::class, 'store']);
        Route::put('/users/{user}', [UserManagementController::class, 'update']);

        Route::get('/roles', [UserManagementController::class, 'roles']);
        Route::put('/users/{user}/role', [UserManagementController::class, 'assignRole']);

    });


