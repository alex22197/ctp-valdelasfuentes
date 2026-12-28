import type { Fase } from '@data-access/competiciones/interfaces/fase.interface';
import type { TipoFase } from '@data-access/competiciones/interfaces/tipo-fase.type';
import type { CalendarioDeFase } from '@data-access/confrontaciones/interfaces/calendario-de-fase.interface';
import type { CondicionEquipo } from '@data-access/confrontaciones/interfaces/condicion-equipo.type';
import type { ConfrontacionNuestroEquipo } from '@data-access/confrontaciones/interfaces/confrontacion-nuestro-equipo.interface';
import { partidosJugados } from './partidos-jugados';

/** La temporada 2026-27 hasta el play-off final, para los tests de la portada. */
export const nosotros = { id: 'n', nombre: 'CTPA Valdelasfuentes', esNuestro: true };

function fase(orden: number, tipo: TipoFase, nombre: string): Fase {
  return { id: `f${orden}`, tipo, nombre, orden, urlGrupo: null, inicio: null, fin: null };
}

function partido(
  jornada: number | null,
  idRival: string,
  condicion: CondicionEquipo,
  dia: string,
  tanteo: readonly [number, number] | null,
): ConfrontacionNuestroEquipo {
  const rival = { id: idRival, nombre: idRival, esNuestro: false };
  return {
    id: `${idRival}-${dia}`,
    jornada,
    local: condicion === 'local' ? nosotros : rival,
    visitante: condicion === 'local' ? rival : nosotros,
    rival,
    condicion,
    estado: tanteo ? 'jugada' : 'programada',
    fechaPrevista: dia,
    fechaHora: tanteo ? `${dia}T11:30:00Z` : null,
    sede: null,
    numeroPistas: null,
    convocatoriaPublicada: false,
    marcador: tanteo && { nuestros: tanteo[0], rival: tanteo[1] },
  };
}

const apertura = fase(1, 'apertura', 'Apertura, 4ª División, zona 1');
export const clausura = fase(3, 'clausura', 'Clausura, 4ª División, zona 1');
export const playoff = fase(5, 'playoff', 'Play-off final, 4ª División, zona 1');
export const final = partido(null, 'padelgon', 'local', '2027-01-09', null);

export const temporada: CalendarioDeFase[] = [
  {
    fase: apertura,
    confrontaciones: [
      partido(1, 'soto', 'visitante', '2026-10-10', [1, 5]),
      partido(2, 'attraction', 'visitante', '2026-10-18', [3, 3]),
      partido(3, 'padelgon', 'local', '2026-10-25', [2, 4]),
    ],
  },
  {
    fase: fase(2, 'retos', 'Retos de descenso, 4ª División'),
    confrontaciones: [partido(null, 'sanse', 'local', '2026-11-07', [4, 2])],
  },
  {
    fase: clausura,
    confrontaciones: [
      partido(1, 'padelante', 'visitante', '2026-11-29', [4, 2]),
      partido(2, 'attraction', 'local', '2026-11-22', [3, 3]),
      partido(3, 'bamvolea', 'visitante', '2026-11-28', [2, 4]),
    ],
  },
  {
    fase: fase(4, 'previa_playoff', 'Fase previa de play-off, 2ª Categoría, zona 1'),
    confrontaciones: [partido(null, 'wars', 'local', '2026-12-13', [1, 5])],
  },
  { fase: playoff, confrontaciones: [final] },
];
export const jugados = partidosJugados(temporada);
