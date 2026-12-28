import { esFalloDeCarga, puedeRecuperar } from './recuperar-carga';

describe('esFalloDeCarga', () => {
  it('reconoce el fallo en cada navegador', () => {
    for (const mensaje of [
      'Failed to fetch dynamically imported module: https://web/chunk-A.js',
      'error loading dynamically imported module: https://web/chunk-A.js',
      'Importing a module script failed.',
    ]) {
      expect(esFalloDeCarga(new TypeError(mensaje))).toBe(true);
    }
  });

  it('deja pasar cualquier otro error', () => {
    expect(esFalloDeCarga(new Error('No se han podido cargar las jornadas.'))).toBe(false);
    expect(esFalloDeCarga(null)).toBe(false);
  });
});

describe('puedeRecuperar', () => {
  it('lo intenta la primera vez y no repite hasta pasado un minuto', () => {
    expect(puedeRecuperar(null, 100_000)).toBe(true);
    expect(puedeRecuperar('100000', 130_000)).toBe(false);
    expect(puedeRecuperar('100000', 160_001)).toBe(true);
  });
});
