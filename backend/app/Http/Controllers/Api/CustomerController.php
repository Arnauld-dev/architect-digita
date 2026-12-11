<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Customer;
use Illuminate\Http\JsonResponse;


class CustomerController extends Controller
{
    //
     public function index(Request $request): JsonResponse
    {
        $customers = Customer::query()
            ->with('user')
            ->latest()
            ->paginate(15);

        return response()->json($customers);
    }

    /**
     * Afficher les détails d'un client.
     */
    public function show(Customer $customer): JsonResponse
    {
        $customer->load([
            'user',
            'orders',
            'invoices',
            'learners',
        ]);

        return response()->json([
            'customer' => $customer,
        ]);
    }
}
