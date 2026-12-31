import { setConsent, useConsent } from '../consent';

// Même apparence pour les deux : refuser doit être aussi simple qu'accepter
const buttonClass =
  'flex-1 min-h-[44px] px-5 rounded-full bg-stone-900 hover:bg-stone-700 text-white text-sm font-bold transition-colors';

export default function ConsentBanner() {
  const { choice, asking } = useConsent();
  if (!asking) return null;

  return (
    <section
      aria-label="Cookies"
      className="fixed inset-x-3 bottom-3 sm:left-auto sm:right-5 sm:bottom-5 sm:w-[400px] max-h-[calc(100dvh-1.5rem)] overflow-y-auto z-50 rounded-2xl bg-white text-stone-700 p-5 shadow-2xl border border-stone-300"
    >
      <p className="font-black text-stone-900 text-base leading-tight mb-2">
        Tu nous aides à améliorer le site ?
      </p>
      <p className="text-sm leading-relaxed">
        Avec ton accord, Google Analytics nous indique quels articles plaisent. Aucune publicité, et tu
        peux changer d'avis à tout moment en bas de page.
      </p>
      <details className="mt-2 text-sm leading-relaxed">
        <summary className="cursor-pointer font-bold text-stone-900 py-1">En savoir plus</summary>
        Google Analytics dépose des cookies sur ton appareil. Google reçoit les articles que tu consultes,
        le type d'appareil et ta zone géographique approximative. Ces cookies expirent au bout de 13 mois.
        Ton choix est gardé 6 mois.{' '}
        <a href="mentions-legales.html#confidentialite" className="font-bold text-stone-900 underline underline-offset-2">
          Tout savoir sur tes données
        </a>
      </details>
      {choice && (
        <p className="mt-2 text-sm">
          Ton choix actuel : <strong>{choice === 'accepte' ? 'accepté' : 'refusé'}</strong>.
        </p>
      )}
      <div className="mt-4 flex gap-3">
        <button type="button" autoFocus={choice !== null} onClick={() => setConsent('refuse')} className={buttonClass}>
          Refuser
        </button>
        <button type="button" onClick={() => setConsent('accepte')} className={buttonClass}>
          Accepter
        </button>
      </div>
    </section>
  );
}
