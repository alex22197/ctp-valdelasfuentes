import type { NavigationError } from '@angular/router';

const CLAVE = 'ctp-recuperacion-carga';
const ESPERA_MS = 60_000;

/** Si el fallo es que no se pudo cargar el fichero de una página (cada navegador lo dice a su modo). */
export function esFalloDeCarga(error: unknown): boolean {
  return (
    error instanceof Error &&
    /dynamically imported module|importing a module script|module script failed/i.test(
      error.message,
    )
  );
}

/** Si toca intentarlo: solo una vez por minuto, para no recargar sin fin. */
export function puedeRecuperar(ultimoIntento: string | null, ahora: number): boolean {
  return ultimoIntento === null || ahora - Number(ultimoIntento) > ESPERA_MS;
}

/**
 * Repara una página que no se pudo cargar porque se publicó otra versión: durante el despliegue
 * un `.js` puede llegar como HTML y quedarse guardado, y una pestaña abierta desde antes pide
 * ficheros que ya no existen. Vuelve a pedir los ficheros sin usar lo guardado y recarga en la
 * página a la que se iba.
 */
export async function recuperarCarga({ error, url }: NavigationError): Promise<void> {
  if (!esFalloDeCarga(error)) {
    return;
  }
  try {
    if (!puedeRecuperar(sessionStorage.getItem(CLAVE), Date.now())) {
      return;
    }
    sessionStorage.setItem(CLAVE, String(Date.now()));
  } catch {
    return; // Sin almacenamiento no se puede saber si ya se intentó.
  }
  const ficheros = performance
    .getEntriesByType('resource')
    .map(({ name }) => name)
    .filter((nombre) => nombre.startsWith(location.origin) && nombre.endsWith('.js'));
  await Promise.allSettled(
    [...new Set(ficheros)].map((fichero) => fetch(fichero, { cache: 'reload' })),
  );
  history.replaceState(null, '', url);
  location.reload();
}
