import type { PartidoEquipo } from '@data-access/estadisticas/interfaces/partido-equipo.interface';
import { resumirTemporada, tamanoBolas, titularTemporada } from './resumen-temporada';

const partido = (ganado: boolean): PartidoEquipo => ({ ganado }) as PartidoEquipo;

describe('resumirTemporada', () => {
  it('cuenta los partidos ganados y los perdidos', () => {
    expect(resumirTemporada([partido(true), partido(false), partido(true)])).toEqual({
      ganados: 2,
      perdidos: 1,
    });
  });

  it('sin partidos, todo a cero', () => {
    expect(resumirTemporada([])).toEqual({ ganados: 0, perdidos: 0 });
  });
});

describe('titularTemporada', () => {
  it('dice cuántos hemos ganado del total', () => {
    expect(titularTemporada({ ganados: 17, perdidos: 19 })).toBe('Hemos ganado 17 de 36 partidos');
  });

  it('con un solo partido, en singular', () => {
    expect(titularTemporada({ ganados: 0, perdidos: 1 })).toBe('Hemos ganado 0 de 1 partido');
  });
});

describe('tamanoBolas', () => {
  it('encoge las bolas según se llena el lado con más', () => {
    expect(tamanoBolas({ ganados: 17, perdidos: 19 })).toBe('grande');
    expect(tamanoBolas({ ganados: 25, perdidos: 40 })).toBe('mediana');
    expect(tamanoBolas({ ganados: 60, perdidos: 24 })).toBe('pequena');
  });
});
