<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Invoice extends Model
{
    use SoftDeletes;

    // statut, montant_paye et numero sont gérés par le serveur (paiements confirmés)
    protected $fillable = [
        'customer_id',
        'source',
        'order_id',
        'enrollment_id',
        'date_emission',
        'date_echeance',
        'sous_total',
        'taxe',
        'total',
        'devise',
        'conditions',
    ];

    protected $casts = [
        'date_emission' => 'date',
        'date_echeance' => 'date',
        'sous_total' => 'integer',
        'taxe' => 'integer',
        'total' => 'integer',
        'montant_paye' => 'integer',
    ];

    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }
    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }
    public function enrollment(): BelongsTo
    {
        return $this->belongsTo(Enrollment::class);
    }
    public function items(): HasMany
    {
        return $this->hasMany(InvoiceItem::class);
    }
    public function payments(): HasMany
    {
        return $this->hasMany(Payment::class);
    }

    // Solde calculé (jamais stocké) : toujours cohérent avec les paiements
    public function getSoldeAttribute(): int
    {
        return max(0, $this->total - $this->montant_paye);
    }

    // Une facture soldée ou annulée ne peut pas être payée
    public function estPayable(): bool
    {
        return in_array($this->statut, ['emise', 'partiellement_payee', 'echue'], true) && $this->solde > 0;
    }
}
