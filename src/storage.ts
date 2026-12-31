// Certains navigateurs interdisent le stockage (navigation privée, cookies bloqués) :
// le site doit continuer à fonctionner sans.
const area = (kind: 'local' | 'session') => (kind === 'local' ? localStorage : sessionStorage);

export function readStorage(kind: 'local' | 'session', key: string): string | null {
  try {
    return area(kind).getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(kind: 'local' | 'session', key: string, value: string) {
  try {
    area(kind).setItem(key, value);
  } catch {
    // Sans stockage, le choix vaut pour la page en cours
  }
}
