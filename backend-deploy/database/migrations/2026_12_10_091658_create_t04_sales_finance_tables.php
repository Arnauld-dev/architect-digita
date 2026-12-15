<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Registre des COMMANDES
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string('numero', 30)->unique();
            $table->foreignId('user_id')->constrained()->restrictOnDelete(); // commande invitée interdite
            $table->foreignId('customer_id')->nullable()->constrained()->nullOnDelete();
            $table->string('statut', 30)->default('en_attente_paiement')->index();
            $table->unsignedBigInteger('sous_total')->default(0);
            $table->unsignedBigInteger('taxe')->default(0);
            $table->unsignedBigInteger('frais_livraison')->default(0);
            $table->unsignedBigInteger('total')->default(0); // recalculé par le serveur
            $table->string('devise', 10)->nullable();
            $table->string('mode_livraison', 50)->nullable();
            $table->json('coordonnees')->nullable();
            $table->string('idempotency_key', 64)->nullable()->unique(); // évite la double commande
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('order_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->constrained()->cascadeOnDelete();
            $table->foreignId('product_id')->nullable()->constrained()->nullOnDelete();
            $table->string('nom');                             // copie : le catalogue peut changer
            $table->unsignedBigInteger('prix_unitaire');       // prix au moment de l'achat
            $table->unsignedSmallInteger('quantite');
            $table->unsignedBigInteger('total');
            $table->timestamps();
        });

        // Registre des FACTURES (distinct des commandes)
        Schema::create('invoices', function (Blueprint $table) {
            $table->id();
            $table->string('numero', 30)->unique();
            $table->foreignId('customer_id')->constrained()->restrictOnDelete();
            $table->string('source', 20)->default('manuelle'); // commande | inscription | manuelle
            $table->foreignId('order_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('enrollment_id')->nullable()->constrained()->nullOnDelete();
            // brouillon|emise|partiellement_payee|payee|echue|annulee|remboursee
            $table->string('statut', 30)->default('brouillon')->index();
            $table->date('date_emission')->nullable();
            $table->date('date_echeance')->nullable()->index();
            $table->unsignedBigInteger('sous_total')->default(0);
            $table->unsignedBigInteger('taxe')->default(0);
            $table->unsignedBigInteger('total')->default(0);
            $table->unsignedBigInteger('montant_paye')->default(0); // solde = total - montant_paye
            $table->string('devise', 10);
            $table->text('conditions')->nullable();
            $table->foreignId('cree_par')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('invoice_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('invoice_id')->constrained()->cascadeOnDelete();
            $table->string('description');
            $table->unsignedSmallInteger('quantite')->default(1);
            $table->unsignedBigInteger('prix_unitaire');
            $table->unsignedBigInteger('taxe')->default(0);
            $table->unsignedBigInteger('total');
            $table->timestamps();
        });

        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('invoice_id')->nullable()->constrained()->restrictOnDelete();
            $table->foreignId('order_id')->nullable()->constrained()->restrictOnDelete();
            $table->unsignedBigInteger('montant');
            $table->string('devise', 10);
            $table->string('prestataire', 50)->nullable();       // LEAPA ou autre
            $table->string('mode', 50)->nullable();
            $table->string('reference_transaction')->nullable();
            // en_attente|confirme|echoue|rembourse. "confirme" UNIQUEMENT après confirmation serveur du prestataire
            $table->string('statut', 20)->default('en_attente')->index();
            $table->timestamp('confirme_le')->nullable();
            $table->string('justificatif')->nullable();
            $table->string('idempotency_key', 64)->nullable()->unique(); // évite le double paiement
            $table->foreignId('cree_par')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->unique(['prestataire', 'reference_transaction']);
        });

        // Notifications reçues du prestataire (webhooks) : un même événement n'est traité qu'une fois
        Schema::create('payment_events', function (Blueprint $table) {
            $table->id();
            $table->string('prestataire', 50);
            $table->string('event_id');
            $table->json('payload')->nullable();
            $table->boolean('signature_valide')->default(false);
            $table->timestamp('traite_le')->nullable();
            $table->timestamps();
            $table->unique(['prestataire', 'event_id']);
        });

        Schema::create('refunds', function (Blueprint $table) {
            $table->id();
            $table->foreignId('payment_id')->constrained()->restrictOnDelete();
            $table->unsignedBigInteger('montant');
            $table->text('motif')->nullable();
            $table->string('statut', 20)->default('demande'); // demande|valide|refuse|effectue
            $table->foreignId('demande_par')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('valide_par')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        foreach (['refunds', 'payment_events', 'payments', 'invoice_items', 'invoices', 'order_items', 'orders'] as $t) {
            Schema::dropIfExists($t);
        }
    }
};
