import { antecedentesRival } from './antecedentes-rival';
import { jugados } from './temporada.fixture';

describe('antecedentesRival', () => {
  it('dice cómo acabó cada partido contra ese rival', () => {
    expect(antecedentesRival(jugados, 'padelgon')).toEqual([
      'Perdimos 2-4 contra ellos (Apertura, jornada 3)',
    ]);
    expect(antecedentesRival(jugados, 'attraction')).toHaveLength(2);
    expect(antecedentesRival(jugados, 'sanse')).toEqual([
      'Ganamos 4-2 contra ellos (Retos de descenso)',
    ]);
    expect(antecedentesRival(jugados, 'otro')).toEqual([]);
  });
});
