import type { ResultadoConfrontacion } from '@data-access/confrontaciones/interfaces/resultado-confrontacion.type';
import { nombreCortoFase } from '@shared/utils/nombre-corto-fase';
import type { PartidoJugado } from '../interfaces/partido-jugado.interface';

const VERBO: Record<ResultadoConfrontacion, string> = {
  victoria: 'Ganamos',
  empate: 'Empatamos',
  derrota: 'Perdimos',
};

/**
 * Lo que pasó esta temporada contra un rival, una frase por partido: «Perdimos 2-4 contra ellos
 * (Apertura, jornada 3)». Vacío si no hemos jugado contra él.
 */
export function antecedentesRival(
  jugados: readonly PartidoJugado[],
  idRival: string,
): readonly string[] {
  return jugados
    .filter(({ confrontacion }) => confrontacion.rival.id === idRival)
    .map(({ fase, confrontacion, marcador, resultado }) => {
      const jornada = confrontacion.jornada ? `, jornada ${confrontacion.jornada}` : '';
      const donde = `${nombreCortoFase(fase.nombre)}${jornada}`;
      return `${VERBO[resultado]} ${marcador.nuestros}-${marcador.rival} contra ellos (${donde})`;
    });
}
