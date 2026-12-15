<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('programs', function (Blueprint $table) {
            $table->id();
            $table->string('code', 30)->unique();
            $table->string('titre');
            $table->string('domaine', 100)->index();
            $table->string('niveau', 30)->index();
            $table->text('description')->nullable();
            $table->json('objectifs')->nullable();
            $table->json('competences')->nullable();
            $table->json('prerequis')->nullable();
            $table->text('methode')->nullable();
            $table->text('modalites_evaluation')->nullable();
            $table->string('duree', 50)->nullable();
            $table->unsignedSmallInteger('volume_horaire')->nullable();
            $table->string('mode', 20)->nullable(); // presentiel | en_ligne | hybride
            $table->string('lieu')->nullable();
            $table->unsignedBigInteger('frais_inscription')->default(0);
            $table->unsignedBigInteger('frais_formation')->default(0);
            $table->string('devise', 10)->nullable();
            $table->text('echeancier')->nullable();
            $table->text('reductions')->nullable();
            $table->string('image')->nullable();
            $table->string('statut', 20)->default('brouillon')->index(); // brouillon|publie|suspendu|archive
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('program_modules', function (Blueprint $table) {
            $table->id();
            $table->foreignId('program_id')->constrained()->cascadeOnDelete();
            $table->string('titre');
            $table->text('contenu')->nullable();
            $table->unsignedSmallInteger('heures')->nullable();
            $table->unsignedSmallInteger('ordre')->default(0);
            $table->timestamps();
        });

        Schema::create('sessions_formation', function (Blueprint $table) {
            $table->id();
            $table->string('code', 40)->unique();
            $table->foreignId('program_id')->constrained()->restrictOnDelete();
            $table->foreignId('trainer_id')->nullable()->constrained()->nullOnDelete();
            $table->date('date_debut');
            $table->date('date_fin')->nullable();
            $table->string('jours', 100)->nullable();
            $table->time('heure_debut')->nullable();
            $table->time('heure_fin')->nullable();
            $table->string('salle_ou_lien')->nullable();
            $table->unsignedSmallInteger('capacite_max');
            $table->unsignedSmallInteger('places_prises')->default(0); // jamais négatif
            $table->boolean('liste_attente')->default(false);
            $table->string('statut', 20)->default('ouverte')->index(); // ouverte|complete|en_cours|cloturee
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('enrollments', function (Blueprint $table) {
            $table->id();
            $table->string('numero', 30)->unique();
            $table->foreignId('learner_id')->constrained()->restrictOnDelete();
            $table->foreignId('session_id')->constrained('sessions_formation')->restrictOnDelete();
            // brouillon|soumise|a_verifier|acceptee|en_attente_paiement|confirmee|refusee|annulee|terminee
            $table->string('statut', 30)->default('soumise')->index();
            $table->text('motif')->nullable(); // refus ou annulation
            $table->boolean('derogation_capacite')->default(false);
            $table->foreignId('derogation_par')->nullable()->constrained('users')->nullOnDelete();
            $table->boolean('consentement')->default(false);
            $table->timestamps();
            $table->softDeletes();
            $table->unique(['learner_id', 'session_id']); // pas de double inscription
        });

        Schema::create('attendances', function (Blueprint $table) {
            $table->id();
            $table->foreignId('enrollment_id')->constrained()->cascadeOnDelete();
            $table->date('date');
            $table->string('statut', 30); // present|retard|absent_justifie|absent_non_justifie
            $table->string('commentaire')->nullable();
            $table->foreignId('saisi_par')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->unique(['enrollment_id', 'date']);
        });

        Schema::create('evaluations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('session_id')->constrained('sessions_formation')->cascadeOnDelete();
            $table->string('titre');
            $table->date('date')->nullable();
            $table->unsignedSmallInteger('bareme')->default(20);
            $table->unsignedSmallInteger('coefficient')->default(1);
            $table->timestamps();
        });

        Schema::create('evaluation_results', function (Blueprint $table) {
            $table->id();
            $table->foreignId('evaluation_id')->constrained()->cascadeOnDelete();
            $table->foreignId('enrollment_id')->constrained()->cascadeOnDelete();
            $table->decimal('note', 5, 2)->nullable(); // note scolaire, pas un montant
            $table->text('commentaire')->nullable();
            $table->foreignId('saisi_par')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->unique(['evaluation_id', 'enrollment_id']);
        });

        Schema::create('certificates', function (Blueprint $table) {
            $table->id();
            $table->string('numero', 40)->unique();
            $table->string('code_verification', 64)->unique();
            $table->foreignId('enrollment_id')->unique()->constrained()->restrictOnDelete();
            $table->date('emis_le');
            $table->foreignId('emis_par')->nullable()->constrained('users')->nullOnDelete();
            $table->string('statut', 20)->default('valide'); // valide | revoque
            $table->timestamps();
        });
    }

    public function down(): void
    {
        foreach (['certificates', 'evaluation_results', 'evaluations', 'attendances', 'enrollments',
                  'sessions_formation', 'program_modules', 'programs'] as $t) {
            Schema::dropIfExists($t);
        }
    }
};
