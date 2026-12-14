
import { FileText } from 'lucide-react'
import LegalLayout from './LegalLayout.jsx'
import { siteInfo } from '../../../config/siteInfo.js'

function ConditionsUtilisation() {
  return (
    <LegalLayout
      titre="Conditions d'utilisation"
      icone={FileText}
      introduction={`Les règles applicables à l'accès et à l'utilisation des services proposés par ${siteInfo.nom}.`}
    >
      <section>
        <h2>1. Objet</h2>
        <p>
          Les présentes conditions définissent les règles d'utilisation du site
          {` ${siteInfo.nom}`} et des services qui y sont proposés.
          En accédant au site ou en utilisant ses fonctionnalités, vous acceptez
          de respecter ces conditions.
        </p>
      </section>

      <section>
        <h2>2. Présentation de l'entreprise</h2>
        <p>{siteInfo.presentation}</p>
        <p><strong>Notre mission :</strong> {siteInfo.mission}</p>

        <div className="legal-contact">
          <p><strong>{siteInfo.nom}</strong></p>
          <p>Adresse : {siteInfo.adresse}</p>
          <p>Téléphone : {siteInfo.telephone}</p>
          <p>
            E-mail : <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
          </p>
        </div>
      </section>

      <section>
        <h2>3. Présentation des services</h2>
        <p>{siteInfo.nom} propose notamment :</p>
        <ul>
          <li>Développement de logiciels personnalisés.</li>
          <li>Conception de sites web vitrines, e-commerce et portfolios.</li>
          <li>Développement d'applications web et Android.</li>
          <li>Conception et mise en place de réseaux informatiques LAN, WAN et Wi-Fi.</li>
          <li>Design graphique, branding et conception UX/UI.</li>
          <li>Services SIG et conception de cartes géomatiques.</li>
          <li>Marketing digital.</li>
          <li>Consultance et accompagnement de projets informatiques.</li>
          <li>Hébergement web et formations numériques.</li>
        </ul>
        <p>
          Les caractéristiques et disponibilités de chaque service sont
          présentées sur les pages correspondantes du site.
        </p>
      </section>

      <section>
        <h2>4. Création de compte</h2>
        <p>
          Certaines fonctionnalités nécessitent la création d'un compte
          personnel. L'utilisateur s'engage à fournir des informations exactes,
          complètes et à jour.
        </p>
        <p>
          Chaque utilisateur est responsable de la confidentialité de ses
          identifiants et des activités réalisées depuis son compte.
        </p>
        <p>
          Les comptes internes de l'entreprise sont créés et gérés par les
          personnes habilitées. L'inscription publique est réservée aux clients.
        </p>
      </section>

      <section>
        <h2>5. Utilisation du site</h2>
        <p>L'utilisateur s'engage à :</p>
        <ul>
          <li>Utiliser le site conformément à la loi.</li>
          <li>Ne pas tenter d'accéder sans autorisation aux espaces protégés.</li>
          <li>Ne pas perturber le fonctionnement du site.</li>
          <li>Ne pas transmettre de contenu frauduleux ou malveillant.</li>
          <li>Ne pas usurper l'identité d'une autre personne.</li>
          <li>Fournir des informations exactes lors des commandes et demandes.</li>
        </ul>
      </section>

      <section>
        <h2>6. Demandes de devis</h2>
        <p>
          Les utilisateurs peuvent soumettre des demandes de devis à partir
          du site. Une demande de devis constitue une demande d'information
          commerciale et ne vaut pas automatiquement acceptation d'une commande.
        </p>
        <p>
          {siteInfo.nom} peut demander des précisions avant de préparer une
          proposition. Le prix, les délais, les prestations et les conditions
          applicables sont communiqués dans le devis.
        </p>
        <p>
          La réalisation du projet commence après accord sur la proposition et
          accomplissement des éventuelles formalités convenues.
        </p>
      </section>

      <section>
        <h2>7. Commandes et achats</h2>
        <p>
          Les utilisateurs peuvent commander les produits ou services disponibles
          sur la boutique. Les informations essentielles relatives à la commande
          sont présentées avant sa validation.
        </p>
        <p>
          Une commande est considérée comme acceptée selon les modalités
          indiquées lors de sa validation ou dans la confirmation transmise
          par {siteInfo.nom}.
        </p>
        <p>
          En cas d'indisponibilité ou de difficulté affectant une commande,
          le client sera informé des solutions possibles.
        </p>
      </section>

      <section>
        <h2>8. Prix et paiements</h2>
        <p>
          Les prix, devises, frais éventuels et modalités de paiement sont
          indiqués au moment de la présentation de l'offre ou de la commande.
        </p>
        <p>
          Les moyens de paiement effectivement disponibles sont ceux présentés
          sur le site ou communiqués par {siteInfo.nom}.
        </p>
        <p>
          Une facture ou une confirmation de paiement peut être mise à
          disposition du client après validation de la transaction.
        </p>
      </section>

      <section>
        <h2>9. Hébergement web</h2>
        <p>
          Les offres d'hébergement sont soumises aux caractéristiques, limites,
          tarifs et périodes de validité indiqués sur la page correspondante
          et dans les conditions de l'offre choisie.
        </p>
        <p>
          Le client est responsable du contenu qu'il héberge et doit respecter
          les lois applicables ainsi que les règles techniques communiquées.
        </p>
        <p>
          Les opérations de renouvellement, de suspension ou de résiliation
          suivent les modalités communiquées lors de la souscription.
        </p>
      </section>

      <section>
        <h2>10. Formations</h2>
        <p>
          Les formations sont proposées selon les programmes, tarifs,
          conditions d'inscription et disponibilités indiqués sur le site.
        </p>
        <p>
          Les participants s'engagent à respecter les consignes pédagogiques
          et le règlement communiqué par l'équipe de formation.
        </p>
      </section>

      <section>
        <h2>11. Facturation et réclamations</h2>
        <p>
          Les informations relatives aux factures et aux paiements sont
          accessibles selon les fonctionnalités disponibles dans l'espace
          utilisateur.
        </p>
        <p>
          Toute erreur constatée sur une commande, une facture ou un paiement
          doit être signalée à {siteInfo.nom} afin qu'elle puisse être examinée.
        </p>
      </section>

      <section>
        <h2>12. Propriété intellectuelle</h2>
        <p>
          Les éléments du site, notamment les textes, logos, visuels,
          interfaces, créations graphiques et logiciels, sont protégés par
          les règles applicables en matière de propriété intellectuelle.
        </p>
        <p>
          Toute reproduction, modification ou exploitation non autorisée de
          ces éléments est interdite, sauf autorisation préalable ou disposition
          légale contraire.
        </p>
      </section>

      <section>
        <h2>13. Disponibilité et responsabilité</h2>
        <p>
          {siteInfo.nom} s'efforce d'assurer le bon fonctionnement du site.
          Toutefois, des interruptions peuvent survenir pour des raisons
          techniques, de maintenance, de sécurité ou indépendantes de notre
          volonté.
        </p>
        <p>
          L'utilisateur reste responsable de son équipement, de sa connexion
          internet et de l'utilisation qu'il fait du site.
        </p>
        <p>
          Aucune disposition de ces conditions ne vise à exclure une
          responsabilité qui ne pourrait légalement être exclue.
        </p>
      </section>

      <section>
        <h2>14. Suspension ou fermeture d'un compte</h2>
        <p>
          En cas de fraude, d'utilisation abusive ou de violation grave des
          présentes conditions, {siteInfo.nom} peut prendre des mesures
          appropriées, notamment limiter ou suspendre l'accès au compte,
          dans le respect des règles applicables.
        </p>
      </section>

      <section>
        <h2>15. Protection des données personnelles</h2>
        <p>
          Le traitement des données personnelles est décrit dans notre
          <a href="/politique-confidentialite"> politique de confidentialité</a>.
          Les utilisateurs sont invités à la consulter.
        </p>
      </section>

      <section>
        <h2>16. Modification des conditions</h2>
        <p>
          {siteInfo.nom} peut modifier ces conditions pour tenir compte
          de l'évolution de ses services ou de la réglementation.
          La version actualisée est publiée sur cette page.
        </p>
        <p>
          Les modifications applicables aux commandes ou contrats déjà conclus
          restent soumises aux règles légales et contractuelles correspondantes.
        </p>
      </section>

      <section>
        <h2>17. Droit applicable et règlement des litiges</h2>
        <p>
          Les présentes conditions sont soumises au droit applicable au
          Burundi, sous réserve des règles impératives applicables.
        </p>
        <p>
          En cas de différend, les parties chercheront d'abord une solution
          amiable. À défaut, le litige pourra être soumis aux juridictions
          compétentes.
        </p>
      </section>

      <section>
        <h2>18. Contact</h2>
        <p>
          Pour toute question concernant ces conditions, vous pouvez contacter
          {` ${siteInfo.nom}`} :
        </p>

        <div className="legal-contact">
          <p><strong>{siteInfo.nom}</strong></p>
          <p>Adresse : {siteInfo.adresse}</p>
          <p>Téléphone : {siteInfo.telephone}</p>
          <p>
            E-mail : <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
          </p>
        </div>
      </section>
    </LegalLayout>
  )
}

export default ConditionsUtilisation
