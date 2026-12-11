<?php

namespace Database\Seeders;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

class RolePermissionSeeder extends Seeder
{ public function run(): void
    {
        app()[PermissionRegistrar::class]->forgetCachedPermissions();

        // CLIENT
        $client = Role::findByName('Client', 'web');

        $client->syncPermissions([
            'voir son profil',
            'modifier son profil',
            'modifier son mot de passe',
            'consulter catalogue',
            'consulter details produits',
            'consulter details services',
            'creer ses commandes',
            'voir ses commandes',
            'consulter details ses commandes',
            'voir ses factures',
            'voir ses paiements',
            'creer ses demandes devis',
            'voir ses demandes devis',
            'consulter details ses demandes devis',
            'consulter projets',
            'consulter programmes formation',
            'sinscrire aux formations',
            'voir ses inscriptions',
            'voir ses certificats',
            'voir ses notifications',
        ]);

        // SUPER ADMINISTRATEUR
        $superAdmin = Role::findByName('Super Administrateur', 'web');
        $superAdmin->syncPermissions(
            Permission::where('guard_name', 'web')->get()
        );

        // DIRECTION
        Role::findByName('Direction', 'web')->syncPermissions([
            'voir utilisateurs',
            'voir clients',
            'voir employes',
            'voir formateurs',
            'voir apprenants',
            'voir produits',
            'voir services',
            'voir projets',
            'voir articles',
            'voir hebergements',
            'voir demandes devis',
            'voir programmes',
            'voir modules',
            'voir sessions',
            'voir inscriptions',
            'voir presences',
            'voir evaluations',
            'voir resultats evaluations',
            'voir certificats',
            'voir commandes',
            'voir factures',
            'voir paiements',
            'voir rapports',
            'voir statistiques',
            'exporter rapports',
        ]);

        // COMPTABILITE
        Role::findByName('Comptabilité', 'web')->syncPermissions([
            'voir clients',
            'voir commandes',
            'voir factures',
            'creer factures',
            'modifier factures',
            'voir paiements',
            'enregistrer paiements',
            'gerer remboursements',
            'voir rapports',
            'voir statistiques',
            'exporter rapports',
        ]);

        // RESPONSABLE FORMATION
        Role::findByName('Responsable Formation', 'web')->syncPermissions([
            'voir formateurs',
            'creer formateurs',
            'modifier formateurs',
            'voir apprenants',
            'creer apprenants',
            'modifier apprenants',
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
        ]);

        // FORMATEUR
        Role::findByName('Formateur', 'web')->syncPermissions([
            'voir ses inscriptions',
            'voir sessions',
            'voir apprenants',
            'voir presences',
            'gerer presences',
            'voir evaluations',
            'gerer evaluations',
            'voir resultats evaluations',
            'gerer resultats evaluations',
        ]);

        // COMMERCIAL / BOUTIQUE
        Role::findByName('Commercial/Boutique', 'web')->syncPermissions([
            'voir clients',
            'voir produits',
            'creer produits',
            'modifier produits',
            'voir services',
            'voir demandes devis',
            'traiter demandes devis',
            'voir commandes',
            'creer commandes',
            'modifier commandes',
            'traiter commandes',
        ]);

        // RH
        Role::findByName('RH', 'web')->syncPermissions([
            'voir employes',
            'creer employes',
            'modifier employes',
            'gerer affectations employes',
            'voir formateurs',
            'voir rapports',
        ]);

        app()[PermissionRegistrar::class]->forgetCachedPermissions();
    }
}
