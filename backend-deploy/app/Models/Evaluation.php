<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Evaluation extends Model
{
    protected $fillable = ['session_id', 'titre', 'date', 'bareme', 'coefficient'];

    protected $casts = ['date' => 'date'];

    public function session(): BelongsTo
    {
        return $this->belongsTo(FormationSession::class, 'session_id');
    }
    public function results(): HasMany
    {
        return $this->hasMany(EvaluationResult::class);
    }
}
