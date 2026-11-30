import type { JornadaJugada } from '@data-access/estadisticas/interfaces/jornada-jugada.interface';
import { agruparResultados } from './tira-resultados';

function jornada(cambios: Partial<JornadaJugada>): JornadaJugada {
  return {
    confrontacionId: 'c1',
    faseId: 'apertura',
    faseNombre: 'Apertura, 4ª División, zona 1',
    faseOrden: 1,
    jornada: 1,
    rival: 'Soto Torrejón',
    condicion: 'visitante',
    partidosGanados: 1,
    partidosPerdidos: 5,
    puntos: 0,
    ...cambios,
  };
}

describe('agruparResultados', () => {
  it('agrupa las jornadas por fase, con el nombre corto y en su orden', () => {
    const grupos = agruparResultados([
      jornada({ confrontacionId: 'c1' }),
      jornada({ confrontacionId: 'c2', jornada: 2, partidosGanados: 3, partidosPerdidos: 3 }),
      jornada({ confrontacionId: 'c3', faseId: 'clausura', faseNombre: 'Clausura, zona 1' }),
    ]);
    expect(grupos.map((g) => [g.nombre, g.jornadas.map((j) => j.confrontacionId)])).toEqual([
      ['Apertura', ['c1', 'c2']],
      ['Clausura', ['c3']],
    ]);
  });

  it('dice cómo nos fue en cada jornada', () => {
    const [grupo] = agruparResultados([
      jornada({ partidosGanados: 4, partidosPerdidos: 2, puntos: 2 }),
      jornada({ partidosGanados: 3, partidosPerdidos: 3, puntos: 1 }),
      jornada({ partidosGanados: 1, partidosPerdidos: 5, puntos: 0 }),
    ]);
    expect(grupo.jornadas.map((j) => j.resultado)).toEqual(['victoria', 'empate', 'derrota']);
    expect(grupo.jornadas[0]).toMatchObject({
      etiqueta: 'J1',
      marcador: '4-2',
      descripcion: 'Jornada 1 contra Soto Torrejón, victoria 4 a 2',
    });
  });

  it('con partidos por jugar, el resultado queda pendiente', () => {
    const [grupo] = agruparResultados([
      jornada({ partidosGanados: 4, partidosPerdidos: 0, puntos: null }),
    ]);
    expect(grupo.jornadas[0].resultado).toBe('pendiente');
    expect(grupo.jornadas[0].descripcion).toBe(
      'Jornada 1 contra Soto Torrejón, con partidos por jugar, 4 a 0',
    );
  });

  it('una eliminatoria no lleva número', () => {
    const [grupo] = agruparResultados([jornada({ jornada: null, rival: 'Sanse B', puntos: 0 })]);
    expect(grupo.jornadas[0].etiqueta).toBeNull();
    expect(grupo.jornadas[0].descripcion).toBe('Contra Sanse B, derrota 1 a 5');
  });
});
