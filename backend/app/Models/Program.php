<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Program extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'code',
        'titre',
        'domaine',
        'niveau',
        'description',
        'objectifs',
        'competences',
        'prerequis',
        'methode',
        'modalites_evaluation',
        'duree',
        'volume_horaire',
        'mode',
        'lieu',
        'frais_inscription',
        'frais_formation',
        'devise',
        'echeancier',
        'reductions',
        'image',
        'statut',
    ];

    protected $casts = [
        'objectifs' => 'array',
        'competences' => 'array',
        'prerequis' => 'array',
        'frais_inscription' => 'integer',
        'frais_formation' => 'integer',
    ];

    public function modules(): HasMany
    {
        return $this->hasMany(ProgramModule::class)->orderBy('ordre');
    }
    public function sessions(): HasMany
    {
        return $this->hasMany(FormationSession::class);
    }
}
