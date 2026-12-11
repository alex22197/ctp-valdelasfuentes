import type { ResultadoConfrontacion } from '@data-access/confrontaciones/interfaces/resultado-confrontacion.type';
import { resultadoDe } from '@data-access/confrontaciones/resultado-confrontacion';
import type { JornadaJugada } from '@data-access/estadisticas/interfaces/jornada-jugada.interface';
import type { GrupoResultadosTira } from '../interfaces/grupo-resultados-tira.interface';
import type { ResultadoJornadaTira } from '../interfaces/resultado-jornada-tira.interface';
import { nombreCortoFase } from '@shared/utils/nombre-corto-fase';

const NOMBRE_RESULTADO: Record<ResultadoConfrontacion | 'pendiente', string> = {
  victoria: 'victoria',
  empate: 'empate',
  derrota: 'derrota',
  pendiente: 'con partidos por jugar,',
};

function resultadoTira(jornada: JornadaJugada): ResultadoJornadaTira {
  const resultado =
    jornada.puntos === null
      ? 'pendiente'
      : resultadoDe({ nuestros: jornada.partidosGanados, rival: jornada.partidosPerdidos });
  const cual = jornada.jornada ? `Jornada ${jornada.jornada} contra` : 'Contra';
  return {
    confrontacionId: jornada.confrontacionId,
    etiqueta: jornada.jornada ? `J${jornada.jornada}` : null,
    marcador: `${jornada.partidosGanados}-${jornada.partidosPerdidos}`,
    resultado,
    descripcion: `${cual} ${jornada.rival}, ${NOMBRE_RESULTADO[resultado]} ${jornada.partidosGanados} a ${jornada.partidosPerdidos}`,
  };
}

/**
 * La tira de resultados: las jornadas jugadas, en su orden, agrupadas por fase (cada fase
 * vuelve a empezar en la jornada 1, así que sin el nombre de la fase no se distinguen).
 */
export function agruparResultados(jornadas: readonly JornadaJugada[]): GrupoResultadosTira[] {
  const grupos: { faseId: string; nombre: string; jornadas: ResultadoJornadaTira[] }[] = [];
  for (const jornada of jornadas) {
    let grupo = grupos.find((g) => g.faseId === jornada.faseId);
    if (!grupo) {
      grupo = { faseId: jornada.faseId, nombre: nombreCortoFase(jornada.faseNombre), jornadas: [] };
      grupos.push(grupo);
    }
    grupo.jornadas.push(resultadoTira(jornada));
  }
  return grupos;
}
