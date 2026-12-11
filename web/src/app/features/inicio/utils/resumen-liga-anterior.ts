import type { FilaClasificacion } from '@data-access/clasificacion/interfaces/fila-clasificacion.interface';
import { nombreCortoFase } from '@shared/utils/nombre-corto-fase';

/**
 * Cómo acabamos la última liga, en una frase para la portada durante una eliminatoria, cuando
 * la tabla ya no cambia: «En la Clausura quedamos 3.º de 4.». `null` si no salimos en ella.
 */
export function resumenLigaAnterior(
  nombreFase: string,
  filas: readonly FilaClasificacion[],
): string | null {
  const nuestra = filas.find((fila) => fila.equipo.esNuestro);
  if (!nuestra || nuestra.posicion === null) {
    return null;
  }
  return `En la ${nombreCortoFase(nombreFase)} quedamos ${nuestra.posicion}.º de ${filas.length}.`;
}
