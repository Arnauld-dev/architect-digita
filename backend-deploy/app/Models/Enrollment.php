<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;

class Enrollment extends Model
{
    use SoftDeletes;

    // numero, statut et dérogations : uniquement par le serveur
    protected $fillable = ['learner_id', 'session_id', 'motif', 'consentement'];

    protected $casts = ['consentement' => 'boolean', 'derogation_capacite' => 'boolean'];

    public const STATUTS = [
        'brouillon',
        'soumise',
        'a_verifier',
        'acceptee',
        'en_attente_paiement',
        'confirmee',
        'refusee',
        'annulee',
        'terminee',
    ];

    public function learner(): BelongsTo
    {
        return $this->belongsTo(Learner::class);
    }
    public function session(): BelongsTo
    {
        return $this->belongsTo(FormationSession::class, 'session_id');
    }
    public function attendances(): HasMany
    {
        return $this->hasMany(Attendance::class);
    }
    public function results(): HasMany
    {
        return $this->hasMany(EvaluationResult::class);
    }
    public function certificate(): HasOne
    {
        return $this->hasOne(Certificate::class);
    }
}
