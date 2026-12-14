
import { ShieldCheck } from 'lucide-react'
import LegalLayout from './LegalLayout.jsx'
import { siteInfo } from '../../../config/siteInfo.js'

function PolitiqueConfidentialite() {
  return (
    <LegalLayout
      titre="Politique de confidentialité"
      icone={ShieldCheck}
      introduction={`Découvrez comment ${siteInfo.nom} collecte, utilise, protège et conserve vos données personnelles.`}
    >
      <section>
        <h2>1. Introduction</h2>
        <p>
          {siteInfo.nom} accorde une importance particulière à la protection
          de la vie privée et des données personnelles de ses utilisateurs.
          Cette politique explique comment vos informations sont collectées,
          utilisées, conservées et protégées lorsque vous utilisez notre site
          et nos services numériques.
        </p>
      </section>

      <section>
        <h2>2. Responsable du traitement</h2>
        <p>
          Le responsable du traitement des données personnelles est
          <strong> {siteInfo.nom}</strong>, société de services informatiques
          fondée en 2024 et située à Bujumbura, Burundi.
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

      <section>
        <h2>3. Données personnelles collectées</h2>
        <p>
          Selon les services que vous utilisez, nous pouvons collecter les
          catégories de données suivantes :
        </p>
        <ul>
          <li>Nom et prénom.</li>
          <li>Adresse e-mail.</li>
          <li>Numéro de téléphone.</li>
          <li>Adresse et informations de contact.</li>
          <li>Informations relatives à votre compte utilisateur.</li>
          <li>Demandes de devis et échanges avec notre équipe.</li>
          <li>Commandes, factures et informations de transaction.</li>
          <li>Informations nécessaires à l'inscription aux formations.</li>
          <li>Données techniques relatives à l'utilisation du site.</li>
        </ul>
        <p>
          Les informations de paiement sensibles, notamment les numéros
          complets de cartes bancaires, ne doivent pas être enregistrées
          directement sur notre site sauf si un dispositif sécurisé et adapté
          le prévoit.
        </p>
      </section>

      <section>
        <h2>4. Pourquoi utilisons-nous vos données ?</h2>
        <p>Vos données peuvent être utilisées pour :</p>
        <ul>
          <li>Créer et gérer votre compte utilisateur.</li>
          <li>Traiter vos commandes et demandes de devis.</li>
          <li>Préparer les factures et suivre les paiements.</li>
          <li>Vous fournir les services demandés.</li>
          <li>Gérer les inscriptions aux formations.</li>
          <li>Vous envoyer des notifications relatives à votre compte.</li>
          <li>Répondre à vos questions et demandes d'assistance.</li>
          <li>Améliorer la sécurité et le fonctionnement du site.</li>
          <li>Respecter nos obligations légales.</li>
        </ul>
      </section>

      <section>
        <h2>5. Base et conditions du traitement</h2>
        <p>
          Les traitements sont réalisés selon leur finalité et leur fondement
          applicable : exécution d'un contrat ou de mesures précontractuelles,
          respect d'une obligation légale, intérêt légitime ou consentement
          lorsque celui-ci est requis.
        </p>
        <p>
          Lorsque le traitement repose sur votre consentement, vous pouvez le
          retirer dans les conditions prévues par la législation applicable.
        </p>
      </section>

      <section>
        <h2>6. Partage des données</h2>
        <p>
          {siteInfo.nom} ne vend pas vos données personnelles. Certaines
          informations peuvent être communiquées uniquement lorsque cela est
          nécessaire :
        </p>
        <ul>
          <li>Aux employés autorisés chargés de traiter votre demande.</li>
          <li>Aux prestataires techniques intervenant dans le fonctionnement du site.</li>
          <li>Aux prestataires de paiement, lorsque cela est nécessaire.</li>
          <li>Aux autorités compétentes lorsque la loi l'exige.</li>
        </ul>
        <p>
          Ces communications doivent être limitées aux informations nécessaires
          à la finalité concernée.
        </p>
      </section>

      <section>
        <h2>7. Conservation des données</h2>
        <p>
          Vos données sont conservées pendant la durée nécessaire aux finalités
          pour lesquelles elles ont été collectées, puis archivées ou supprimées
          conformément aux obligations légales et aux règles applicables.
        </p>
        <p>
          La durée peut varier selon la nature des informations : compte
          utilisateur, commande, facture, demande de devis ou obligation
          comptable.
        </p>
      </section>

      <section>
        <h2>8. Sécurité des données</h2>
        <p>
          Nous mettons en œuvre des mesures techniques et organisationnelles
          adaptées afin de protéger les données contre l'accès non autorisé,
          la perte, la modification, la divulgation ou la destruction.
        </p>
        <p>
          Nous encourageons également chaque utilisateur à protéger son mot
          de passe et à ne pas le communiquer à un tiers.
        </p>
      </section>

      <section>
        <h2>9. Cookies et technologies similaires</h2>
        <p>
          Le site peut utiliser des cookies ou des technologies similaires pour
          assurer son fonctionnement, maintenir votre session, mémoriser
          certaines préférences et améliorer votre expérience.
        </p>
        <p>
          Les cookies non essentiels, lorsqu'ils sont utilisés, doivent être
          soumis au mécanisme d'information et de consentement applicable.
          Vous pouvez également gérer les cookies depuis les paramètres de
          votre navigateur.
        </p>
      </section>

      <section>
        <h2>10. Vos droits</h2>
        <p>
          Sous réserve des conditions et limites prévues par la législation
          applicable, vous pouvez notamment demander :
        </p>
        <ul>
          <li>L'accès à vos données personnelles.</li>
          <li>La rectification des données inexactes.</li>
          <li>L'effacement de certaines données.</li>
          <li>La limitation de certains traitements.</li>
          <li>La prise en compte de votre opposition lorsque ce droit s'applique.</li>
          <li>Le retrait de votre consentement lorsqu'il constitue la base du traitement.</li>
        </ul>
        <p>
          Pour exercer vos droits, contactez-nous à l'adresse :
          <a href={`mailto:${siteInfo.email}`}> {siteInfo.email}</a>.
        </p>
      </section>

      <section>
        <h2>11. Liens vers des sites externes</h2>
        <p>
          Notre site peut contenir des liens vers des plateformes externes.
          {siteInfo.nom} ne contrôle pas leurs politiques de confidentialité.
          Nous vous invitons à consulter leurs propres conditions.
        </p>
      </section>

      <section>
        <h2>12. Modifications de cette politique</h2>
        <p>
          Cette politique peut être mise à jour afin de tenir compte de
          l'évolution de nos services, de nos pratiques ou de la réglementation.
          La version publiée sur cette page est celle qui doit être consultée.
        </p>
      </section>

      <section>
        <h2>13. Nous contacter</h2>
        <p>
          Pour toute question concernant cette politique ou le traitement de
          vos données personnelles, contactez-nous :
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

export default PolitiqueConfidentialite
