<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

class PermissionSeeder extends Seeder
{

    public function run(): void
    {
        // Vider le cache des permissions
        app()[PermissionRegistrar::class]->forgetCachedPermissions();

        $permissions = [

            // Gestion des utilisateurs
            'voir utilisateurs',
            'creer utilisateurs',
            'modifier utilisateurs',
            'desactiver utilisateurs',

            // Gestion des rôles et permissions
            'voir roles',
            'creer roles',
            'modifier roles',
            'supprimer roles',
            'attribuer roles',
            'voir permissions',
            'attribuer permissions',

            // Gestion des clients
            'voir clients',
            'creer clients',
            'modifier clients',
            'supprimer clients',

            // Gestion des employés
            'voir employes',
            'creer employes',
            'modifier employes',
            'supprimer employes',
            'gerer affectations employes',

            // Gestion des formateurs et apprenants
            'voir formateurs',
            'creer formateurs',
            'modifier formateurs',
            'supprimer formateurs',
            'voir apprenants',
            'creer apprenants',
            'modifier apprenants',
            'supprimer apprenants',

            // Gestion des produits et services
            'voir produits',
            'creer produits',
            'modifier produits',
            'supprimer produits',
            'gerer categories',
            'voir services',
            'creer services',
            'modifier services',
            'supprimer services',

            // Gestion des projets, articles et hébergements
            'voir projets',
            'gerer projets',
            'voir articles',
            'gerer articles',
            'voir hebergements',
            'gerer hebergements',

            // Gestion des demandes de devis
            'voir demandes devis',
            'creer demandes devis',
            'modifier demandes devis',
            'traiter demandes devis',

            // Gestion des formations
            'voir programmes',
            'gerer programmes',
            'voir modules',
            'gerer modules',
            'voir sessions',
            'gerer sessions',
            'voir inscriptions',
            'gerer inscriptions',
            'voir presences',
            'gerer presences',
            'voir evaluations',
            'gerer evaluations',
            'voir resultats evaluations',
            'gerer resultats evaluations',
            'voir certificats',
            'gerer certificats',

            // Gestion commerciale
            'voir commandes',
            'creer commandes',
            'modifier commandes',
            'traiter commandes',
            'voir factures',
            'creer factures',
            'modifier factures',
            'voir paiements',
            'enregistrer paiements',
            'gerer remboursements',

            // Gestion des notifications
            'voir notifications',
            'gerer notifications',

            // Rapports et statistiques
            'voir rapports',
            'voir statistiques',
            'exporter rapports',

            // Journalisation et sécurité
            'voir journal activites',
            'gerer securite',

            // Espace personnel du client
            'voir son profil',
            'modifier son profil',
            'modifier son mot de passe',

            // Produits et services
            'consulter catalogue',
            'consulter details produits',
            'consulter details services',

            // Commandes personnelles
            'creer ses commandes',
            'voir ses commandes',
            'consulter details ses commandes',

            // Factures et paiements personnels
            'voir ses factures',
            'voir ses paiements',

            // Demandes de devis personnelles
            'creer ses demandes devis',
            'voir ses demandes devis',
            'consulter details ses demandes devis',

            // Projets et formations
            'consulter projets',
            'consulter programmes formation',
            'sinscrire aux formations',
            'voir ses inscriptions',
            'voir ses certificats',

            // Notifications personnelles
            'voir ses notifications',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate([
                'name' => $permission,
                'guard_name' => 'web',
            ]);
        }

        // Vider à nouveau le cache
        app()[PermissionRegistrar::class]->forgetCachedPermissions();
    }
}
