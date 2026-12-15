<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Payment extends Model
{
    // statut et confirme_le ne sont JAMAIS modifiables en masse :
    // seul un webhook vérifié du prestataire les change.
    protected $fillable = [
        'invoice_id',
        'order_id',
        'montant',
        'devise',
        'prestataire',
        'mode',
        'reference_transaction',
        'justificatif',
        'idempotency_key',
        'cree_par',
    ];

    protected $casts = ['montant' => 'integer', 'confirme_le' => 'datetime'];

    public function invoice(): BelongsTo
    {
        return $this->belongsTo(Invoice::class);
    }
    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }
    public function refunds(): HasMany
    {
        return $this->hasMany(Refund::class);
    }

    public function estConfirme(): bool
    {
        return $this->statut === 'confirme';
    }
}
