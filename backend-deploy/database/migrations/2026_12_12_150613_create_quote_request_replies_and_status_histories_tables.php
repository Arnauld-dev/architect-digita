<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Réponses et propositions commerciales
        Schema::create('quote_request_replies', function (Blueprint $table) {
            $table->id();

            $table->foreignId('quote_request_id')
                ->constrained('quote_requests')
                ->cascadeOnDelete();

            $table->foreignId('user_id')
                ->constrained('users')
                ->restrictOnDelete();

            $table->longText('contenu');

            $table->timestamps();
        });

        // Historique des changements de statut
        Schema::create('quote_request_status_histories', function (Blueprint $table) {
            $table->id();

            $table->foreignId('quote_request_id')
                ->constrained('quote_requests')
                ->cascadeOnDelete();

            $table->string('ancien_statut', 20)->nullable();
            $table->string('nouveau_statut', 20);

            $table->foreignId('user_id')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quote_request_status_histories');
        Schema::dropIfExists('quote_request_replies');
    }
};
