import { partidosJugados } from './partidos-jugados';
import { jugados, playoff, temporada } from './temporada.fixture';

describe('partidosJugados', () => {
  it('deja fuera los que no tienen marcador y ordena por el día de juego', () => {
    expect(jugados).toHaveLength(8);
    expect(jugados.map(({ etiqueta }) => etiqueta)).toEqual([
      'J1',
      'J2',
      'J3',
      'Reto',
      'J2',
      'J3',
      'J1',
      'Previa',
    ]);
  });

  it('uno sin fecha nunca pasa por el último', () => {
    const jugado = jugados[0].confrontacion;
    const sinFecha = { ...jugado, id: 'sin-fecha', fechaHora: null, fechaPrevista: null };
    const calendario = [...temporada, { fase: playoff, confrontaciones: [sinFecha] }];
    expect(partidosJugados(calendario)[0]?.confrontacion.id).toBe('sin-fecha');
  });
});
