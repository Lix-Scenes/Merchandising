import type { Product } from './data/products';
import { readStorage, writeStorage } from './storage';

/*
 * Mesure d'audience : rien n'est chargé ni envoyé tant que le visiteur n'a pas accepté (voir consent.ts).
 *
 * Trois événements, qui portent tous le paramètre `nom_article` :
 *   product_scroll_view  l'article est passé à l'écran (une fois par visite)
 *   view_item            sa fiche a été ouverte
 *   contact_reseau       clic vers Instagram ou Facebook (paramètre `reseau`)
 */
const GA_ID = 'G-3KBP47M4FM';
const COOKIE_LIFETIME = 395 * 24 * 60 * 60; // 13 mois, en secondes
const SEEN_KEY = 'lix-articles-vus';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let enabled = false;

function setGoogleDisabled(disabled: boolean) {
  (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = disabled;
}

export function startAnalytics() {
  enabled = true;
  setGoogleDisabled(false);
  if (window.gtag) return;

  const layer: unknown[] = [];
  window.dataLayer = layer;
  window.gtag = function () {
    // gtag.js attend l'objet `arguments` lui-même : un tableau serait ignoré
    // eslint-disable-next-line prefer-rest-params
    layer.push(arguments);
  };
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, {
    cookie_expires: COOKIE_LIFETIME,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}

// Arrête la mesure et efface les cookies, y compris ceux posés avant l'arrivée du bandeau
export function stopAnalytics() {
  enabled = false;
  setGoogleDisabled(true);
  for (const cookie of document.cookie.split('; ')) {
    const name = cookie.split('=')[0];
    if (!name.startsWith('_ga')) continue;
    const expired = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    document.cookie = expired;
    document.cookie = `${expired}; domain=${location.hostname}`;
  }
}

function track(event: string, params: Record<string, unknown>) {
  if (enabled) window.gtag?.('event', event, params);
}

// Les tee-shirts standard et Édition Spéciale portent le même nom sur le site
function articleParams(product: Product) {
  return {
    nom_article: product.isSpecial ? `${product.name} Édition Spéciale` : product.name,
    categorie_article: product.category,
  };
}

const seen = new Set((readStorage('session', SEEN_KEY) ?? '').split(','));

export function trackArticleSeen(product: Product) {
  const id = String(product.id);
  if (!enabled || seen.has(id)) return;
  seen.add(id);
  writeStorage('session', SEEN_KEY, [...seen].join(','));
  track('product_scroll_view', articleParams(product));
}

export function trackArticleOpened(product: Product) {
  const article = articleParams(product);
  track('view_item', {
    ...article,
    currency: 'EUR',
    value: product.price,
    items: [
      {
        item_id: String(product.id),
        item_name: article.nom_article,
        item_category: product.category,
        price: product.price,
      },
    ],
  });
}

export function trackContact(reseau: 'Instagram' | 'Facebook', product?: Product) {
  track('contact_reseau', {
    reseau,
    ...(product ? articleParams(product) : { nom_article: '(pied de page)' }),
  });
}
