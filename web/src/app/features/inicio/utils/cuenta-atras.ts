import type { ConfrontacionNuestroEquipo } from '@data-access/confrontaciones/interfaces/confrontacion-nuestro-equipo.interface';
import { diaDeJuego } from '@data-access/confrontaciones/proxima-confrontacion';

const MS_POR_DIA = 86_400_000;

/**
 * Lo que falta para un partido, para verlo junto a la fecha: «Faltan 12 días», «Es mañana» o
 * «Es hoy». Si solo se sabe el fin de semana, al llegar dice «Es este fin de semana». `null`
 * sin fecha o si ya pasó. `hoy` es AAAA-MM-DD en Madrid.
 */
export function cuentaAtras(partido: ConfrontacionNuestroEquipo, hoy: string): string | null {
  const dia = diaDeJuego(partido);
  if (dia === null || dia < hoy) {
    return null;
  }
  const dias = Math.round((Date.parse(dia) - Date.parse(hoy)) / MS_POR_DIA);
  if (dias > 1) {
    return `Faltan ${dias} días`;
  }
  if (!partido.fechaHora) {
    return dias === 1 ? 'Falta 1 día' : 'Es este fin de semana';
  }
  return dias === 1 ? 'Es mañana' : 'Es hoy';
}
