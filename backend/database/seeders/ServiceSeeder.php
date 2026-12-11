<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use App\Models\Service;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = [
            [
                'slug' => 'developpement-web',
                'titre' => 'Développement web',
                'icone' => 'Code',
                'description' => 'Sites vitrines, portails et plateformes web sur mesure, rapides, lisibles sur mobile et bien référencés.',
                'a_la_une' => true,
                'ordre' => 1,
            ],
            [
                'slug' => 'ecommerce',
                'titre' => 'Création de site e-commerce',
                'icone' => 'ShoppingCart',
                'description' => 'Boutique en ligne avec catalogue, panier, commandes et paiement, adaptée à votre activité.',
                'a_la_une' => true,
                'ordre' => 2,
            ],
            [
                'slug' => 'logiciel-api',
                'titre' => 'Développement logiciel et API',
                'icone' => 'Braces',
                'description' => 'Logiciels sur mesure et connexion de vos outils grâce à des API documentées.',
                'a_la_une' => false,
                'ordre' => 3,
            ],
            [
                'slug' => 'mobile',
                'titre' => 'Applications mobiles Android et iOS',
                'icone' => 'Smartphone',
                'description' => 'Applications Android et iOS pour vos clients ou vos équipes, reliées à vos systèmes.',
                'a_la_une' => true,
                'ordre' => 4,
            ],
            [
                'slug' => 'gestion-sur-mesure',
                'titre' => 'Systèmes de gestion sur mesure',
                'icone' => 'Settings',
                'description' => 'Logiciels de gestion pour écoles, pharmacies, restaurants, commerces et organisations.',
                'a_la_une' => false,
                'ordre' => 5,
            ],
            [
                'slug' => 'seo',
                'titre' => 'Référencement SEO',
                'icone' => 'Search',
                'description' => 'Améliorez la visibilité de votre site sur Google grâce à un référencement naturel structuré.',
                'a_la_une' => true,
                'ordre' => 6,
            ],
            [
                'slug' => 'marketing-digital',
                'titre' => 'Marketing digital',
                'icone' => 'Megaphone',
                'description' => 'Stratégie, réseaux sociaux et campagnes pour faire connaître votre activité et générer des demandes.',
                'a_la_une' => false,
                'ordre' => 7,
            ],
            [
                'slug' => 'redaction-web',
                'titre' => 'Rédaction web',
                'icone' => 'PenTool',
                'description' => 'Textes clairs et optimisés pour vos pages, vos fiches services et votre blog.',
                'a_la_une' => false,
                'ordre' => 8,
            ],
            [
                'slug' => 'design-graphique',
                'titre' => 'Design graphique',
                'icone' => 'Palette',
                'description' => 'Logo, identité visuelle et supports de communication cohérents avec votre marque.',
                'a_la_une' => false,
                'ordre' => 9,
            ],
            [
                'slug' => 'reseaux',
                'titre' => 'Réseaux, Wi-Fi, VoIP et vidéosurveillance',
                'icone' => 'Wifi',
                'description' => 'Installation et support de vos réseaux, du Wi-Fi, de la téléphonie IP et de la vidéosurveillance.',
                'a_la_une' => false,
                'ordre' => 10,
            ],
            [
                'slug' => 'hebergement-maintenance',
                'titre' => 'Hébergement et maintenance',
                'icone' => 'Server',
                'description' => 'Hébergement, sécurité et maintenance de votre site pour qu’il reste en ligne et à jour.',
                'a_la_une' => false,
                'ordre' => 11,
            ],
            [
                'slug' => 'gestion-projet',
                'titre' => 'Gestion de projet',
                'icone' => 'ClipboardList',
                'description' => 'Pilotage de vos projets numériques : cadrage, planning, suivi et réception.',
                'a_la_une' => false,
                'ordre' => 12,
            ],
            [
                'slug' => 'sig-cartographie',
                'titre' => 'SIG et cartographie',
                'icone' => 'Map',
                'description' => 'Cartes interactives et analyse de données géographiques.',
                'a_la_une' => false,
                'ordre' => 13,
            ],
            [
                'slug' => 'formation',
                'titre' => 'Formation informatique',
                'icone' => 'GraduationCap',
                'description' => 'Formations pour maîtriser les outils numériques, en présentiel.',
                'a_la_une' => false,
                'ordre' => 14,
            ],
        ];

        foreach ($services as $service) {
            Service::updateOrCreate(
                ['slug' => $service['slug']],
                array_merge($service, ['publie' => true])
            );
        }
    }
}
