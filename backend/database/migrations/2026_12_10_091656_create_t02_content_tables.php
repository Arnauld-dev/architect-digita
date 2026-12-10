<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->string('nom');
            $table->string('slug')->unique();
            $table->string('type', 20)->index(); // produit | article | realisation
            $table->foreignId('parent_id')->nullable()->constrained('categories')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->nullable()->constrained()->nullOnDelete();
            $table->string('nom');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->unsignedBigInteger('prix')->nullable();  // entier, jamais de flottant
            $table->string('devise', 10)->nullable();
            $table->unsignedInteger('stock')->default(0);    // ne peut pas être négatif
            $table->boolean('disponible')->default(true);
            $table->string('image')->nullable();
            $table->string('statut', 20)->default('brouillon')->index(); // brouillon | publie | archive
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('titre');
            $table->text('description')->nullable();
            $table->longText('details')->nullable();
            $table->string('icone', 50)->nullable();
            $table->boolean('a_la_une')->default(false); // les 4 services de l'accueil
            $table->unsignedSmallInteger('ordre')->default(0);
            $table->boolean('publie')->default(true);
            $table->timestamps();
        });

        // Packages d'hébergement présentés (la commande se fait sur LWS)
        Schema::create('hosting_packages', function (Blueprint $table) {
            $table->id();
            $table->string('nom');
            $table->unsignedBigInteger('prix')->nullable();
            $table->string('devise', 10)->nullable();
            $table->string('periode', 20)->nullable();
            $table->string('duree', 50)->nullable();
            $table->string('stockage', 50)->nullable();
            $table->string('sites', 30)->nullable();
            $table->string('bases_donnees', 30)->nullable();
            $table->string('domaines', 30)->nullable();
            $table->string('emails', 30)->nullable();
            $table->string('ssl', 50)->nullable();
            $table->json('autres')->nullable();
            $table->string('renouvellement')->nullable();
            $table->string('lien_commande', 500)->nullable(); // https:// officiel LWS
            $table->string('statut', 20)->default('brouillon')->index(); // brouillon|publie|suspendu|archive
            $table->unsignedSmallInteger('ordre')->default(0);
            $table->timestamps();
        });

        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->nullable()->constrained()->nullOnDelete();
            $table->string('titre');
            $table->text('description')->nullable();
            $table->json('technologies')->nullable();
            $table->date('date_realisation')->nullable();
            $table->string('image')->nullable();
            $table->boolean('publie')->default(false);
            $table->timestamps();
        });

        Schema::create('articles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('auteur_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('titre');
            $table->string('slug')->unique();
            $table->text('resume')->nullable();
            $table->longText('contenu')->nullable();
            $table->string('image')->nullable();
            $table->string('statut', 20)->default('brouillon')->index();
            $table->timestamp('publie_le')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('quote_requests', function (Blueprint $table) {
            $table->id();
            $table->string('numero', 30)->unique();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete(); // connexion obligatoire
            $table->string('nom');
            $table->string('email');
            $table->string('telephone', 30);
            $table->string('service', 100);
            $table->text('description');
            $table->string('budget', 100)->nullable();
            $table->string('statut', 20)->default('nouveau')->index(); // nouveau|en_cours|traite|refuse
            $table->foreignId('traite_par')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        foreach (['quote_requests', 'articles', 'projects', 'hosting_packages', 'services', 'products', 'categories'] as $t) {
            Schema::dropIfExists($t);
        }
    }
};
