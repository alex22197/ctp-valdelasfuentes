import { estaPorJugar } from '@data-access/confrontaciones/estado-jornada';
import type { ConfrontacionNuestroEquipo } from '@data-access/confrontaciones/interfaces/confrontacion-nuestro-equipo.interface';
import { diaDeJuego } from '@data-access/confrontaciones/proxima-confrontacion';
import type { AccionGestionJornada } from '../interfaces/accion-gestion-jornada.interface';

/**
 * Lo que un gestor puede querer hacer con una jornada según el momento: antes de jugarla, su
 * convocatoria; el día del partido, también meter los resultados; cuando ya pasó, los
 * resultados primero y la alineación después, para corregir quién jugó o en qué lado.
 * `hoy` es AAAA-MM-DD en Madrid.
 */
export function accionesGestionJornada(
  jornada: ConfrontacionNuestroEquipo,
  hoy: string,
): AccionGestionJornada[] {
  const resultados = ['/resultados', jornada.id];
  const alineacion = ['/convocatoria', jornada.id];
  if (!estaPorJugar(jornada.estado)) {
    return [
      { texto: 'Editar resultados', ruta: resultados },
      { texto: 'Alineación', ruta: alineacion },
    ];
  }
  const dia = diaDeJuego(jornada);
  if (dia === null || dia > hoy) {
    return [{ texto: 'Convocatoria', ruta: alineacion }];
  }
  if (dia === hoy) {
    return [
      { texto: 'Convocatoria', ruta: alineacion },
      { texto: 'Meter resultados', ruta: resultados },
    ];
  }
  return [
    { texto: 'Meter resultados', ruta: resultados },
    { texto: 'Alineación', ruta: alineacion },
  ];
}
