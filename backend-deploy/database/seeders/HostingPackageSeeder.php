<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use App\Models\HostingPackage;
use Illuminate\Database\Seeder;

class HostingPackageSeeder extends Seeder
{
    public function run(): void
    {
        $packages = [
            [
                'nom' => 'Basique',
                'prix' => 100000,
                'stockage' => '1 Go (SSD)',
                'sites' => '1',
                'bases_donnees' => '1',
                'domaines' => '1',
                'emails' => '3',
            ],
            [
                'nom' => 'Standard',
                'prix' => 150000,
                'stockage' => '2 Go (SSD)',
                'sites' => '1',
                'bases_donnees' => '1',
                'domaines' => '1',
                'emails' => '5',
            ],
            [
                'nom' => 'Intermédiaire',
                'prix' => 250000,
                'stockage' => '5 Go (SSD)',
                'sites' => '2',
                'bases_donnees' => '2',
                'domaines' => '2',
                'emails' => '10',
            ],
            [
                'nom' => 'Avancé',
                'prix' => 350000,
                'stockage' => '10 Go (SSD)',
                'sites' => '2',
                'bases_donnees' => '2',
                'domaines' => '2',
                'emails' => '20',
            ],
            [
                'nom' => 'Professionnel',
                'prix' => 450000,
                'stockage' => '20 Go (SSD)',
                'sites' => '3',
                'bases_donnees' => '3',
                'domaines' => '5',
                'emails' => '50',
            ],
            [
                'nom' => 'VIP',
                'prix' => 600000,
                'stockage' => '50 Go (SSD)',
                'sites' => '5',
                'bases_donnees' => '5',
                'domaines' => '5',
                'emails' => 'Illimités',
            ],
        ];

        foreach ($packages as $index => $package) {
            HostingPackage::updateOrCreate(
                ['nom' => $package['nom']],
                array_merge($package, [
                    'devise' => 'Fbu',
                    'periode' => '/ an',
                    'duree' => '1 an',
                    'ssl' => null,
                    'autres' => [],
                    'renouvellement' => null,
                    'lien_commande' => null,
                    'statut' => 'publie',
                    'ordre' => $index + 1,
                ])
            );
        }
    }
}
