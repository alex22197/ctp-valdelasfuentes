import type { FilaClasificacion } from '@data-access/clasificacion/interfaces/fila-clasificacion.interface';
import { caminoTemporada } from './camino-temporada';
import { clausura, nosotros, playoff, temporada } from './temporada.fixture';

describe('caminoTemporada', () => {
  const filas = [1, 2, 3, 4].map((posicion): FilaClasificacion => ({
    posicion,
    equipo: posicion === 3 ? nosotros : { id: `${posicion}`, nombre: '', esNuestro: false },
    puntos: 0,
    ganados: 0,
    empatados: 0,
    perdidos: 0,
    partidosFavor: null,
    partidosContra: null,
    actualizadaEn: null,
  }));

  it('va de la última liga a la fase actual', () => {
    const camino = caminoTemporada(temporada, clausura, filas, playoff);
    expect(camino.map(({ nombre, detalle, estado }) => [nombre, detalle, estado])).toEqual([
      ['Clausura', '3.º de 4', 'liga'],
      ['Fase previa de play-off', '1-5', 'derrota'],
      ['Play-off final', 'Finde del 9 ene', 'pendiente'],
    ]);
  });

  it('sin puesto ni cruce, lo dice', () => {
    const sinCruce = [...temporada.slice(0, 4), { fase: playoff, confrontaciones: [] }];
    const camino = caminoTemporada(sinCruce, clausura, [], playoff);
    expect(camino[0]?.detalle).toBe('Terminada');
    expect(camino.at(-1)?.detalle).toBe('Cruce por publicar');
  });
});
