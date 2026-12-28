import type { BalanceConfrontaciones } from '@data-access/confrontaciones/interfaces/balance-confrontaciones.interface';
import type { CondicionEquipo } from '@data-access/confrontaciones/interfaces/condicion-equipo.type';
import type { PartidoJugado } from './partido-jugado.interface';

/** Cómo llega el equipo al próximo partido, según lo que ha jugado esta temporada. */
export interface ComoLlegamos {
  readonly ultimo: PartidoJugado;
  /** Los últimos partidos, del más antiguo al más reciente. */
  readonly forma: readonly PartidoJugado[];
  /** Dónde se juega el próximo: el balance es el de los partidos en ese mismo sitio. */
  readonly condicion: CondicionEquipo;
  readonly balance: BalanceConfrontaciones;
}
