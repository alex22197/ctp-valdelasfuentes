import type { ResultadoJornadaTira } from './resultado-jornada-tira.interface';

/** Las jornadas de una fase en la tira de resultados, en el orden en que se jugaron. */
export interface GrupoResultadosTira {
  readonly faseId: string;
  /** Nombre corto de la fase: «Apertura». */
  readonly nombre: string;
  readonly jornadas: readonly ResultadoJornadaTira[];
}
