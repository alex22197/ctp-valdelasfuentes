import { mapearEquipoResumen } from './equipo.mapper';

describe('mapearEquipoResumen', () => {
  it('pasa el equipo a camelCase', () => {
    expect(mapearEquipoResumen({ id: 'e1', nombre: 'Padelgon "C"', es_nuestro: false })).toEqual({
      id: 'e1',
      nombre: 'Padelgon "C"',
      esNuestro: false,
    });
  });

  it('añade el nombre corto solo si lo tiene', () => {
    expect(
      mapearEquipoResumen({
        id: 'e2',
        nombre: 'CTPA Valdelasfuentes',
        nombre_corto: 'Valdelasfuentes',
        es_nuestro: true,
      }),
    ).toEqual({
      id: 'e2',
      nombre: 'CTPA Valdelasfuentes',
      nombreCorto: 'Valdelasfuentes',
      esNuestro: true,
    });
    expect(
      mapearEquipoResumen({
        id: 'e3',
        nombre: "Pa'delante",
        nombre_corto: null,
        es_nuestro: false,
      }),
    ).not.toHaveProperty('nombreCorto');
  });
});
