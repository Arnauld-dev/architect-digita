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
use App\Http\Controllers\Api\CustomerController;
use App\Http\Controllers\Api\PasswordResetController;
use App\Http\Controllers\Api\EmployeeController;
use App\Http\Controllers\Api\EmployeeAssignmentController;
use App\Http\Controllers\Api\AppNotificationController;
use App\Http\Controllers\Api\ReportController;

// Authentification
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    // Réinitialisation du mot de passe
    Route::post('/forgot-password', [PasswordResetController::class, 'sendResetLink']);
    Route::post('/reset-password', [PasswordResetController::class, 'resetPassword']);
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::put('/change-password', [AuthController::class, 'changePassword']);
        Route::put('/profile', [AuthController::class, 'updateProfile'])
            ->middleware('permission:modifier son profil');
    });
});

// Contenu public du site
Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{slug}', [ProductController::class, 'show']);

Route::get('/services', [ServiceController::class, 'index']);
Route::get('/services/featured', [ServiceController::class, 'featured']);
Route::get('/services/{slug}', [ServiceController::class, 'show']);


// Gestion administrative des services
Route::middleware('auth:sanctum')
    ->prefix('admin/services')
    ->group(function () {
        Route::get('/', [ServiceController::class, 'adminIndex'])
            ->middleware('permission:voir services');

        Route::get('/{service}', [ServiceController::class, 'adminShow'])
            ->middleware('permission:voir services');

        Route::post('/', [ServiceController::class, 'store'])
            ->middleware('permission:creer services');

        Route::put('/{service}', [ServiceController::class, 'update'])
            ->middleware('permission:modifier services');

        Route::delete('/{service}', [ServiceController::class, 'destroy'])
            ->middleware('permission:supprimer services');

        Route::patch('/{service}/publication', [ServiceController::class, 'togglePublication'])
            ->middleware('permission:modifier services');
    });

Route::get('/programs', [ProgramController::class, 'index']);
Route::get('/programs/{code}', [ProgramController::class, 'show']);

Route::get('/projects', [ProjectController::class, 'index']);
Route::get('/projects/{id}', [ProjectController::class, 'show']);

Route::get('/articles', [ArticleController::class, 'index']);
Route::get('/articles/{slug}', [ArticleController::class, 'show']);

Route::get('/hosting-packages', [HostingPackageController::class, 'index']);
Route::get('/hosting-packages/{id}', [HostingPackageController::class, 'show']);

Route::middleware('auth:sanctum')
    ->prefix('admin/hosting-packages')
    ->group(function () {

        // Consulter les offres
        Route::get('/', [HostingPackageController::class, 'adminIndex'])
            ->middleware('permission:voir hebergements');

        // Consulter une offre
        Route::get('/{hostingPackage}', [HostingPackageController::class, 'adminShow'])
            ->middleware('permission:voir hebergements');

        // Créer une offre
        Route::post('/', [HostingPackageController::class, 'store'])
            ->middleware('permission:gerer hebergements');

        // Modifier une offre
        Route::put('/{hostingPackage}', [HostingPackageController::class, 'update'])
            ->middleware('permission:gerer hebergements');

        // Supprimer une offre
        Route::delete('/{hostingPackage}', [HostingPackageController::class, 'destroy'])
            ->middleware('permission:gerer hebergements');

        // Publier ou dépublier une offre
        Route::patch('/{hostingPackage}/publication', [HostingPackageController::class, 'togglePublication'])
            ->middleware('permission:gerer hebergements');


    });

    // Rapports et statistiques
Route::middleware('auth:sanctum')
    ->prefix('admin/reports')
    ->group(function () {

        Route::get('/summary', [ReportController::class, 'summary'])
            ->middleware('permission:voir statistiques');

        Route::get('/daily', [ReportController::class, 'daily'])
            ->middleware('permission:voir statistiques');

        Route::get('/monthly', [ReportController::class, 'monthly'])
            ->middleware('permission:voir statistiques');
    });

// Demandes de devis

// Demandes de devis - Client
Route::middleware([
    'auth:sanctum',
    'permission:creer ses demandes devis'
])->post('/quote-requests', [
    QuoteRequestController::class,
    'store'
]);

Route::middleware('auth:sanctum')
    ->prefix('my/quote-requests')
    ->group(function () {

        Route::get('/', [
            QuoteRequestController::class,
            'myIndex'
        ])->middleware('permission:voir ses demandes devis');

        Route::get('/{quoteRequest}', [
            QuoteRequestController::class,
            'myShow'
        ])->middleware('permission:consulter details ses demandes devis');
    });

// Administration des demandes de devis
Route::middleware('auth:sanctum')
    ->prefix('admin/quote-requests')
    ->group(function () {

        Route::get('/', [
            QuoteRequestController::class,
            'adminIndex'
        ])->middleware('permission:voir demandes devis');

        Route::get('/{quoteRequest}', [
            QuoteRequestController::class,
            'adminShow'
        ])->middleware('permission:voir demandes devis');

        Route::patch('/{quoteRequest}/assign', [
            QuoteRequestController::class,
            'assign'
        ])->middleware('permission:traiter demandes devis');

        Route::patch('/{quoteRequest}/status', [
            QuoteRequestController::class,
            'updateStatus'
        ])->middleware('permission:traiter demandes devis');

        Route::post('/{quoteRequest}/replies', [
            QuoteRequestController::class,
            'storeReply'
        ])->middleware('permission:traiter demandes devis');
    });



// Administration des utilisateurs
Route::middleware(['auth:sanctum', 'role:Super Administrateur'])
    ->prefix('admin')
    ->group(function () {

        Route::get('/users', [UserManagementController::class, 'index']);
        Route::get('/users/{user}', [UserManagementController::class, 'show']);
        Route::post('/users', [UserManagementController::class, 'store']);
        Route::put('/users/{user}', [UserManagementController::class, 'update']);
        Route::delete('/users/{user}', [UserManagementController::class, 'destroy']);

        Route::get('/roles', [UserManagementController::class, 'roles']);
        Route::put('/users/{user}/role', [UserManagementController::class, 'assignRole']);
    });


// Gestion des clients
Route::middleware('auth:sanctum')
    ->prefix('admin/customers')
    ->group(function () {

        // Consulter les clients
        Route::middleware('permission:voir clients')->group(function () {
            Route::get('/', [CustomerController::class, 'index']);
            Route::get('/{customer}', [CustomerController::class, 'show']);
        });

        // Créer un client
        Route::post('/', [CustomerController::class, 'store'])
            ->middleware('permission:creer clients');

        // Modifier un client
        Route::put('/{customer}', [CustomerController::class, 'update'])
            ->middleware('permission:modifier clients');

        // Supprimer un client
        Route::delete('/{customer}', [CustomerController::class, 'destroy'])
            ->middleware('permission:supprimer clients');
    });

// gestion employees
Route::middleware('auth:sanctum')
    ->prefix('admin/employees')
    ->group(function () {

        Route::middleware('permission:voir employes')->group(function () {
            Route::get('/', [EmployeeController::class, 'index']);
            Route::get('/{employee}', [EmployeeController::class, 'show']);
        });

        Route::post('/', [EmployeeController::class, 'store'])
            ->middleware('permission:creer employes');

        Route::put('/{employee}', [EmployeeController::class, 'update'])
            ->middleware('permission:modifier employes');

        Route::delete('/{employee}', [EmployeeController::class, 'destroy'])
            ->middleware('permission:supprimer employes');
        Route::middleware('permission:voir employes')->group(function () {
            Route::get('/{employee}/assignments', [
                EmployeeAssignmentController::class,
                'index'
            ]);
        });

        Route::post('/{employee}/assignments', [
            EmployeeAssignmentController::class,
            'store'
        ])->middleware('permission:gerer affectations employes');

        Route::put('/assignments/{employeeAssignment}', [
            EmployeeAssignmentController::class,
            'update'
        ])->middleware('permission:gerer affectations employes');

        Route::delete('/assignments/{employeeAssignment}', [
            EmployeeAssignmentController::class,
            'destroy'
        ])->middleware('permission:gerer affectations employes');
    });

// Notifications de l'utilisateur connecté
Route::middleware('auth:sanctum')
    ->prefix('my/notifications')
    ->group(function () {

        Route::get('/', [
            AppNotificationController::class,
            'index'
        ]);

        Route::get('/unread', [
            AppNotificationController::class,
            'unread'
        ]);

        Route::get('/unread-count', [
            AppNotificationController::class,
            'unreadCount'
        ]);

        Route::patch('/{notification}/read', [
            AppNotificationController::class,
            'markAsRead'
        ]);

        Route::patch('/read-all', [
            AppNotificationController::class,
            'markAllAsRead'
        ]);
    });
