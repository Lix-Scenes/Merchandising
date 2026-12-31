declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Envoie un événement à Google Analytics ; ne fait rien si le script est absent ou bloqué.
export function track(event: string, params: Record<string, unknown>) {
  window.gtag?.('event', event, params);
}
