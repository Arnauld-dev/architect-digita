<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Certificate extends Model
{
    // Entièrement généré par le serveur après vérification des critères
    protected $fillable = [];

    protected $casts = ['emis_le' => 'date'];

    public function enrollment(): BelongsTo
    {
        return $this->belongsTo(Enrollment::class);
    }
    public function emisPar(): BelongsTo
    {
        return $this->belongsTo(User::class, 'emis_par');
    }
}
