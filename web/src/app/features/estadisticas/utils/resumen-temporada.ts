import type { PartidoEquipo } from '@data-access/estadisticas/interfaces/partido-equipo.interface';
import type { ResumenTemporada } from '../interfaces/resumen-temporada.interface';
import type { TamanoBolas } from '../interfaces/tamano-bolas.type';

/** Cuántos partidos de pareja hemos ganado y perdido. Los WO cuentan: son del equipo. */
export function resumirTemporada(partidos: readonly PartidoEquipo[]): ResumenTemporada {
  const ganados = partidos.filter((partido) => partido.ganado).length;
  return { ganados, perdidos: partidos.length - ganados };
}

/** El dato dicho en una frase, para el título: «Hemos ganado 17 de 36 partidos». */
export function titularTemporada({ ganados, perdidos }: ResumenTemporada): string {
  const total = ganados + perdidos;
  return `Hemos ganado ${ganados} de ${total} ${total === 1 ? 'partido' : 'partidos'}`;
}

/**
 * Tamaño de las bolas de la pista según cuántas hay en el lado más lleno: al avanzar la
 * temporada se hacen más pequeñas para que la pista no crezca sin fin.
 */
export function tamanoBolas({ ganados, perdidos }: ResumenTemporada): TamanoBolas {
  const masLleno = Math.max(ganados, perdidos);
  if (masLleno <= 24) {
    return 'grande';
  }
  return masLleno <= 54 ? 'mediana' : 'pequena';
}
