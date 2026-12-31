import { useEffect } from 'react';
import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import ConsentBanner from './ConsentBanner';
import { association } from '../data/association';
import { askConsent, restoreConsent } from '../consent';

const linkClass = 'font-bold text-stone-900 underline underline-offset-2 hover:text-stone-600';

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="sm:flex sm:gap-4">
      <dt className="sm:w-52 shrink-0 font-bold text-stone-900">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h3 className="mb-2 text-lg font-black text-stone-900">{title}</h3>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

export default function LegalPage() {
  const { nom, forme, adresse, siret, directeurPublication, email, telephone } = association;

  useEffect(restoreConsent, []);

  // La page est construite après son chargement : on rejoint ici la partie demandée dans l'adresse
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <div className="min-h-screen bg-[#111111]">
      <ConsentBanner />
      <Header />

      <main className="bg-stone-100 text-stone-700 leading-relaxed">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <a href="./" className={`${linkClass} inline-block py-2`}>
            ← Retour au catalogue
          </a>
          <h1 className="mt-4 text-3xl sm:text-4xl font-black text-stone-900">
            Mentions légales et confidentialité
          </h1>

          <h2 id="mentions" className="scroll-mt-28 mt-10 text-2xl font-black text-stone-900">
            Mentions légales
          </h2>
          <Section title="Qui publie ce site">
            <dl className="space-y-2">
              <Row label="Nom">{nom}</Row>
              <Row label="Statut">{forme}</Row>
              <Row label="Siège">{adresse}</Row>
              <Row label="SIRET">{siret}</Row>
              {directeurPublication && (
                <Row label="Responsable de la publication">{directeurPublication}</Row>
              )}
              <Row label="E-mail">
                <a href={`mailto:${email}`} className={linkClass}>{email}</a>
              </Row>
              <Row label="Téléphone">
                <a href={`tel:${telephone.replace(/\s/g, '')}`} className={linkClass}>{telephone}</a>
              </Row>
            </dl>
          </Section>
          <Section title="Qui héberge ce site">
            <dl className="space-y-2">
              <Row label="Nom">GitHub, Inc. (service GitHub Pages)</Row>
              <Row label="Adresse">88 Colin P. Kelly Jr. St., San Francisco, CA 94107, États-Unis</Row>
              <Row label="Contact">
                <a href="https://support.github.com/contact" className={linkClass}>support.github.com/contact</a>
              </Row>
            </dl>
          </Section>

          <h2 id="confidentialite" className="scroll-mt-28 mt-14 text-2xl font-black text-stone-900">
            Confidentialité
          </h2>
          <Section title="Dans tous les cas">
            <p>
              Ce site ne te demande ni nom, ni adresse, ni paiement. {nom} est responsable de l'utilisation
              des données décrite ici.
            </p>
            <p>
              Pour des raisons de sécurité, l'hébergeur enregistre l'adresse IP des visiteurs. Nous n'y avons
              pas accès. GitHub explique ses règles dans sa{' '}
              <a
                href="https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement"
                className={linkClass}
              >
                déclaration de confidentialité
              </a>
              .
            </p>
            <p>Ta réponse au bandeau des cookies est gardée 6 mois dans ton navigateur.</p>
          </Section>
          <Section title="Seulement si tu acceptes">
            <p>
              Nous utilisons Google Analytics pour savoir quels articles plaisent et améliorer le catalogue.
              Il n'y a aucune publicité. Si tu refuses, rien n'est envoyé et le site fonctionne pareil.
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Données recueillies :</strong> pages et articles consultés, clics vers nos réseaux
                sociaux, type d'appareil et zone géographique approximative.
              </li>
              <li>
                <strong>Qui les voit :</strong> les personnes qui gèrent le site pour l'association, et Google,
                qui les traite pour nous et peut le faire hors de l'Union européenne.
              </li>
              <li>
                <strong>Durée :</strong> 13 mois maximum pour les cookies, 14 mois maximum pour les données
                détaillées dans Google Analytics.
              </li>
              <li>
                <strong>Ce qui nous y autorise :</strong> ton accord, que tu peux retirer quand tu veux.
              </li>
            </ul>
            <p>
              Google explique le reste dans ses{' '}
              <a href="https://policies.google.com/privacy?hl=fr" className={linkClass}>
                règles de confidentialité
              </a>
              .
            </p>
            <button
              type="button"
              onClick={askConsent}
              className="min-h-[44px] px-5 rounded-full bg-stone-900 hover:bg-stone-700 text-white text-sm font-bold transition-colors"
            >
              Changer mon choix
            </button>
          </Section>
          <Section title="Tes droits">
            <p>
              Tu peux demander à consulter, corriger ou effacer les données qui te concernent, ou t'opposer à
              leur utilisation. Écris-nous à{' '}
              <a href={`mailto:${email}`} className={linkClass}>{email}</a>, ou par courrier à l'adresse du
              siège.
            </p>
            <p>
              Si notre réponse ne te convient pas, tu peux adresser une{' '}
              <a href="https://www.cnil.fr/fr/plaintes" className={linkClass}>réclamation à la CNIL</a>.
            </p>
          </Section>
          <Section title="Facebook et Instagram">
            <p>
              Nos liens ouvrent ces sites, qui appliquent leurs propres règles. Rien ne leur est envoyé tant que
              tu n'as pas cliqué.
            </p>
          </Section>
        </div>
      </main>

      <Footer messages={false} />
    </div>
  );
}
