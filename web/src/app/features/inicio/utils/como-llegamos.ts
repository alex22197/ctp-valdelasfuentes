import type { CondicionEquipo } from '@data-access/confrontaciones/interfaces/condicion-equipo.type';
import { balanceDe } from '@data-access/confrontaciones/resultado-confrontacion';
import type { ComoLlegamos } from '../interfaces/como-llegamos.interface';
import type { PartidoJugado } from '../interfaces/partido-jugado.interface';

const PARTIDOS_DE_FORMA = 5;

/**
 * Cómo llegamos al próximo partido: el último jugado, los cinco últimos y el balance donde toca
 * jugar (en casa o fuera). `jugados` va por fecha; `null` si aún no hay ninguno.
 */
export function comoLlegamos(
  jugados: readonly PartidoJugado[],
  condicion: CondicionEquipo,
): ComoLlegamos | null {
  const ultimo = jugados.at(-1);
  if (!ultimo) {
    return null;
  }
  const enEseSitio = jugados
    .map(({ confrontacion }) => confrontacion)
    .filter((confrontacion) => confrontacion.condicion === condicion);
  return {
    ultimo,
    forma: jugados.slice(-PARTIDOS_DE_FORMA),
    condicion,
    balance: balanceDe(enEseSitio),
  };
}
