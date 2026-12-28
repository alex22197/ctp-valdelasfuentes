import type { FilaClasificacion } from '@data-access/clasificacion/interfaces/fila-clasificacion.interface';
import type { Fase } from '@data-access/competiciones/interfaces/fase.interface';
import type { CalendarioDeFase } from '@data-access/confrontaciones/interfaces/calendario-de-fase.interface';
import { describirFechaBreve } from '@shared/utils/fechas';
import { nombreCortoFase } from '@shared/utils/nombre-corto-fase';
import type { PasoCamino } from '../interfaces/paso-camino.interface';
import { partidosJugados } from './partidos-jugados';

/**
 * El camino desde la última liga hasta la fase actual, para la portada durante una eliminatoria:
 * «Clausura, 3.º de 4», «Fase previa de play-off, 1-5», «Play-off final, Finde del 9 ene».
 */
export function caminoTemporada(
  calendario: readonly CalendarioDeFase[],
  liga: Fase,
  filas: readonly FilaClasificacion[],
  actual: Fase,
): readonly PasoCamino[] {
  return calendario
    .filter(({ fase }) => fase.orden >= liga.orden && fase.orden <= actual.orden)
    .map((grupo) => (grupo.fase.id === liga.id ? pasoLiga(liga, filas) : pasoEliminatoria(grupo)));
}

function pasoLiga(liga: Fase, filas: readonly FilaClasificacion[]): PasoCamino {
  const puesto = filas.find((fila) => fila.equipo.esNuestro)?.posicion ?? null;
  return {
    id: liga.id,
    nombre: nombreCortoFase(liga.nombre),
    detalle: puesto === null ? 'Terminada' : `${puesto}.º de ${filas.length}`,
    estado: 'liga',
  };
}

function pasoEliminatoria(grupo: CalendarioDeFase): PasoCamino {
  const { fase, confrontaciones } = grupo;
  const base = { id: fase.id, nombre: nombreCortoFase(fase.nombre) };
  const jugado = partidosJugados([grupo]).at(-1);
  if (jugado) {
    const { marcador, resultado } = jugado;
    return { ...base, detalle: `${marcador.nuestros}-${marcador.rival}`, estado: resultado };
  }
  const partido = confrontaciones.at(-1);
  const detalle = partido
    ? describirFechaBreve(partido.fechaHora, partido.fechaPrevista)
    : 'Cruce por publicar';
  return { ...base, detalle, estado: 'pendiente' };
}
