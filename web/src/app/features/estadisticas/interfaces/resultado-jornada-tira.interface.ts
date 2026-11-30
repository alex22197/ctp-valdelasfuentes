import type { ResultadoConfrontacion } from '@data-access/confrontaciones/interfaces/resultado-confrontacion.type';

/** Una jornada en la tira de resultados: su número, su marcador y cómo nos fue. */
export interface ResultadoJornadaTira {
  readonly confrontacionId: string;
  /** «J3»; `null` en las eliminatorias, que no tienen número. */
  readonly etiqueta: string | null;
  /** Partidos ganados y perdidos: «4-2». */
  readonly marcador: string;
  /** `pendiente` mientras quede algún partido por jugar: el marcador aún puede cambiar. */
  readonly resultado: ResultadoConfrontacion | 'pendiente';
  /** Para lectores de pantalla: «Jornada 3 contra Padelgon, derrota 2 a 4». */
  readonly descripcion: string;
}
