<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PaymentEvent extends Model
{
    protected $fillable = ['prestataire', 'event_id', 'payload', 'signature_valide', 'traite_le'];

    protected $casts = [
        'payload' => 'array',
        'signature_valide' => 'boolean',
        'traite_le' => 'datetime',
    ];
}
