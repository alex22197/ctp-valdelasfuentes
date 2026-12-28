import { etiquetaSinJornada } from '@data-access/competiciones/estado-fase';
import type { CalendarioDeFase } from '@data-access/confrontaciones/interfaces/calendario-de-fase.interface';
import { diaDeJuego } from '@data-access/confrontaciones/proxima-confrontacion';
import { resultadoDe } from '@data-access/confrontaciones/resultado-confrontacion';
import type { PartidoJugado } from '../interfaces/partido-jugado.interface';

/**
 * Las confrontaciones con marcador de toda la temporada, por el día en que se jugaron: el
 * número de jornada no sirve, porque a veces la J3 se juega antes que la J1. Las que no tienen
 * fecha van delante, para que nunca pasen por la última.
 */
export function partidosJugados(calendario: readonly CalendarioDeFase[]): PartidoJugado[] {
  return calendario
    .flatMap(({ fase, confrontaciones }) =>
      confrontaciones.flatMap((confrontacion): PartidoJugado[] => {
        const { marcador, jornada } = confrontacion;
        if (!marcador) {
          return [];
        }
        const etiqueta = jornada ? `J${jornada}` : (etiquetaSinJornada(fase.tipo) ?? '–');
        return [{ fase, confrontacion, marcador, resultado: resultadoDe(marcador), etiqueta }];
      }),
    )
    .sort((a, b) => cuando(a).localeCompare(cuando(b)));
}

function cuando({ confrontacion }: PartidoJugado): string {
  return `${diaDeJuego(confrontacion) ?? ''} ${confrontacion.fechaHora ?? ''}`;
}
