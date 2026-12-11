import type { Tables } from '@core/supabase/interfaces/database.types';
import type { EquipoResumen } from './interfaces/equipo-resumen.interface';

type FilaEquipo = Pick<Tables<'equipo'>, 'id' | 'nombre' | 'es_nuestro'> &
  Partial<Pick<Tables<'equipo'>, 'nombre_corto'>>;

export function mapearEquipoResumen(fila: FilaEquipo): EquipoResumen {
  const resumen = { id: fila.id, nombre: fila.nombre, esNuestro: fila.es_nuestro };
  return fila.nombre_corto ? { ...resumen, nombreCorto: fila.nombre_corto } : resumen;
}
