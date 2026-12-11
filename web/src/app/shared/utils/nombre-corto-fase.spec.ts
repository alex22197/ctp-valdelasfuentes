import { nombreCortoFase } from './nombre-corto-fase';

describe('nombreCortoFase', () => {
  it('se queda con lo que va antes de la división y la zona', () => {
    expect(nombreCortoFase('Apertura, 4ª División, zona 1')).toBe('Apertura');
    expect(nombreCortoFase('Retos de descenso, 4ª División')).toBe('Retos de descenso');
  });

  it('un nombre sin comas se queda igual', () => {
    expect(nombreCortoFase('Clausura')).toBe('Clausura');
  });

  it('si no queda nada, devuelve el nombre entero', () => {
    expect(nombreCortoFase(', zona 1')).toBe(', zona 1');
  });
});
