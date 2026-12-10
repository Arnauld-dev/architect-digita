<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Fiche client (distincte du compte interne, liée explicitement à un user)
        Schema::create('customers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->unique()->constrained()->nullOnDelete();
            $table->string('type', 20)->default('particulier'); // particulier | entreprise
            $table->string('nom');
            $table->string('email')->nullable()->index();
            $table->string('telephone', 30)->nullable()->index();
            $table->string('adresse')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('employees', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->unique()->constrained()->nullOnDelete();
            $table->string('matricule', 30)->unique();
            $table->string('nom');
            $table->string('prenom');
            $table->string('email_pro')->nullable();
            $table->string('telephone_pro', 30)->nullable();
            $table->string('fonction', 100)->nullable();
            $table->string('departement', 100)->nullable();
            $table->date('date_entree')->nullable();
            $table->string('statut', 20)->default('actif')->index(); // actif | suspendu | parti
            $table->timestamps();
            $table->softDeletes();
        });

        // Historique des affectations

        Schema::create('employee_assignments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('employee_id')->constrained()->cascadeOnDelete();
            $table->string('responsabilite', 50); // administration, comptabilite, vente, formation...
            $table->date('date_debut');
            $table->date('date_fin')->nullable();
            $table->foreignId('attribue_par')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('trainers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->unique()->constrained()->nullOnDelete();
            $table->string('nom');
            $table->string('prenom')->nullable();
            $table->string('email')->nullable();
            $table->string('telephone', 30)->nullable();
            $table->text('specialites')->nullable();
            $table->text('disponibilites')->nullable();
            $table->boolean('actif')->default(true);
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('learners', function (Blueprint $table) {
            $table->id();
            $table->string('numero', 30)->unique();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('customer_id')->nullable()->constrained()->nullOnDelete();
            $table->string('nom');
            $table->string('prenom');
            $table->date('date_naissance')->nullable();
            $table->string('telephone', 30)->nullable()->index();
            $table->string('email')->nullable()->index();
            $table->string('adresse')->nullable();
            $table->string('niveau_etudes', 100)->nullable();
            $table->string('contact_urgence')->nullable();
            $table->string('statut', 20)->default('actif');
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        foreach (['learners', 'trainers', 'employee_assignments', 'employees', 'customers'] as $t) {
            Schema::dropIfExists($t);
        }
    }
};
