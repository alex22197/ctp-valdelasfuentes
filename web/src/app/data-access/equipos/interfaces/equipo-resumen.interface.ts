/** Datos mínimos de un equipo para mostrarlo en listas, tablas y marcadores. */
export interface EquipoResumen {
  readonly id: string;
  readonly nombre: string;
  readonly esNuestro: boolean;
  /** Para tablas y resultados estrechos; sin él, se usa `nombre`. */
  readonly nombreCorto?: string;
}
