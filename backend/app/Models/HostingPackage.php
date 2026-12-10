<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HostingPackage extends Model
{
    protected $fillable = [
        'nom',
        'prix',
        'devise',
        'periode',
        'duree',
        'stockage',
        'sites',
        'bases_donnees',
        'domaines',
        'emails',
        'ssl',
        'autres',
        'renouvellement',
        'lien_commande',
        'statut',
        'ordre',
    ];

    protected $casts = ['prix' => 'integer', 'autres' => 'array'];

    // Seuls les liens https:// sont acceptés (la commande se fait sur LWS)
    public function setLienCommandeAttribute(?string $valeur): void
    {
        $this->attributes['lien_commande'] =
            ($valeur && str_starts_with($valeur, 'https://')) ? $valeur : null;
    }
}
