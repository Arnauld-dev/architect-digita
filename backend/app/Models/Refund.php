<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Refund extends Model
{
    // statut et valide_par : validation réservée aux rôles autorisés
    protected $fillable = ['payment_id', 'montant', 'motif', 'demande_par'];

    protected $casts = ['montant' => 'integer'];

    public function payment(): BelongsTo
    {
        return $this->belongsTo(Payment::class);
    }
    public function demandePar(): BelongsTo
    {
        return $this->belongsTo(User::class, 'demande_par');
    }
    public function validePar(): BelongsTo
    {
        return $this->belongsTo(User::class, 'valide_par');
    }
}
