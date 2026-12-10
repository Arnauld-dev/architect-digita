<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class FormationSession extends Model
{
    use SoftDeletes;

    protected $table = 'sessions_formation';

    // places_prises et statut sont gérés par le serveur (transaction + verrou)
    protected $fillable = [
        'code',
        'program_id',
        'trainer_id',
        'date_debut',
        'date_fin',
        'jours',
        'heure_debut',
        'heure_fin',
        'salle_ou_lien',
        'capacite_max',
        'liste_attente',
    ];

    protected $casts = [
        'date_debut' => 'date',
        'date_fin' => 'date',
        'liste_attente' => 'boolean',
        'capacite_max' => 'integer',
        'places_prises' => 'integer',
    ];

    public function program(): BelongsTo
    {
        return $this->belongsTo(Program::class);
    }
    public function trainer(): BelongsTo
    {
        return $this->belongsTo(Trainer::class);
    }
    public function enrollments(): HasMany
    {
        return $this->hasMany(Enrollment::class, 'session_id');
    }
    public function evaluations(): HasMany
    {
        return $this->hasMany(Evaluation::class, 'session_id');
    }

    public function placesRestantes(): int
    {
        return max(0, $this->capacite_max - $this->places_prises);
    }

    public function estCloturee(): bool
    {
        return $this->statut === 'cloturee';
    }
}
