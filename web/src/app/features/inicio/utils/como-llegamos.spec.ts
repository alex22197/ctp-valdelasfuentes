import { comoLlegamos } from './como-llegamos';
import { jugados } from './temporada.fixture';

describe('comoLlegamos', () => {
  it('ordena por el día de juego, no por el número de jornada', () => {
    const forma = comoLlegamos(jugados, 'local')?.forma ?? [];
    expect(forma.map((p) => `${p.etiqueta} ${p.marcador.nuestros}-${p.marcador.rival}`)).toEqual([
      'Reto 4-2',
      'J2 3-3',
      'J3 2-4',
      'J1 4-2',
      'Previa 1-5',
    ]);
  });

  it('da el último partido y el balance del sitio donde se juega el próximo', () => {
    const enCasa = comoLlegamos(jugados, 'local');
    expect(enCasa?.ultimo.confrontacion.rival.id).toBe('wars');
    expect(enCasa?.balance).toEqual({ victorias: 1, empates: 1, derrotas: 2 });
    expect(comoLlegamos(jugados, 'visitante')?.balance).toEqual({
      victorias: 1,
      empates: 1,
      derrotas: 2,
    });
  });

  it('sin nada jugado, nada', () => {
    expect(comoLlegamos([], 'local')).toBeNull();
  });
});
