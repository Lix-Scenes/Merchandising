import { useSyncExternalStore } from 'react';
import { startAnalytics, stopAnalytics } from './analytics';
import { readStorage, writeStorage } from './storage';

export type Choice = 'accepte' | 'refuse';

interface ConsentState {
  choice: Choice | null;
  asking: boolean; // le bandeau est affiché
}

const KEY = 'lix-cookies';
const CHOICE_LIFETIME = 182 * 24 * 60 * 60 * 1000; // 6 mois, durée conseillée par la CNIL

function readChoice(): Choice | null {
  const [choice, date] = (readStorage('local', KEY) ?? '').split(':');
  const valid = (choice === 'accepte' || choice === 'refuse') && Date.now() - Number(date) < CHOICE_LIFETIME;
  return valid ? choice : null;
}

const initialChoice = readChoice();
let state: ConsentState = { choice: initialChoice, asking: initialChoice === null };
const listeners = new Set<() => void>();

function update(next: ConsentState) {
  state = next;
  listeners.forEach(listener => listener());
}

function apply(choice: Choice | null) {
  if (choice === 'accepte') startAnalytics();
  else stopAnalytics();
}

// À l'arrivée sur le site : applique le choix déjà enregistré
export const restoreConsent = () => apply(state.choice);

export function setConsent(choice: Choice) {
  writeStorage('local', KEY, `${choice}:${Date.now()}`);
  apply(choice);
  update({ choice, asking: false });
}

export const askConsent = () => update({ ...state, asking: true });

export function useConsent(): ConsentState {
  return useSyncExternalStore(
    listener => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state
  );
}
