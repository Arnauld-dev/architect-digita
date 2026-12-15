<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class QuoteRequest extends Model
{
    // numero, user_id, statut et traite_par sont attribués par le serveur
    protected $fillable = [
    'nom',
    'email',
    'telephone',
    'service',
    'description',
    'budget',
    'statut',
    'traite_par',
];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
    public function traitePar(): BelongsTo
    {
        return $this->belongsTo(User::class, 'traite_par');
    }
    public function replies(): HasMany
    {
        return $this->hasMany(QuoteRequestReply::class);
    }

    public function statusHistories(): HasMany
    {
        return $this->hasMany(QuoteRequestStatusHistory::class);
    }
}
