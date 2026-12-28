import type { Fase } from '@data-access/competiciones/interfaces/fase.interface';
import type { ConfrontacionNuestroEquipo } from '@data-access/confrontaciones/interfaces/confrontacion-nuestro-equipo.interface';
import type { MarcadorConfrontacion } from '@data-access/confrontaciones/interfaces/marcador-confrontacion.interface';
import type { ResultadoConfrontacion } from '@data-access/confrontaciones/interfaces/resultado-confrontacion.type';

/** Una confrontación nuestra que ya tiene marcador, con la fase en la que se jugó. */
export interface PartidoJugado {
  readonly fase: Fase;
  readonly confrontacion: ConfrontacionNuestroEquipo;
  readonly marcador: MarcadorConfrontacion;
  readonly resultado: ResultadoConfrontacion;
  /** «J3» o, sin número de jornada, «Reto», «Previa»… */
  readonly etiqueta: string;
}
