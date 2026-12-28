import type { ResultadoConfrontacion } from '@data-access/confrontaciones/interfaces/resultado-confrontacion.type';

/** Una fase en el camino de la temporada: su nombre corto y cómo acabó o cuándo se juega. */
export interface PasoCamino {
  readonly id: string;
  readonly nombre: string;
  readonly detalle: string;
  /** El resultado de la eliminatoria, `liga` si fue un grupo o `pendiente` si no se ha jugado. */
  readonly estado: ResultadoConfrontacion | 'liga' | 'pendiente';
}
