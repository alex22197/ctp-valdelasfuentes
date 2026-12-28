import { cuentaAtras } from './cuenta-atras';
import { final } from './temporada.fixture';

describe('cuentaAtras', () => {
  const conHora = { ...final, fechaHora: '2027-01-09T12:00:00Z' };

  it('cuenta los días que faltan, también al cambiar de año', () => {
    expect(cuentaAtras(final, '2026-12-28')).toBe('Faltan 12 días');
  });

  it('con hora, dice si es mañana u hoy', () => {
    expect(cuentaAtras(conHora, '2027-01-08')).toBe('Es mañana');
    expect(cuentaAtras(conHora, '2027-01-09')).toBe('Es hoy');
  });

  it('con solo el fin de semana, no promete el día', () => {
    expect(cuentaAtras(final, '2027-01-08')).toBe('Falta 1 día');
    expect(cuentaAtras(final, '2027-01-09')).toBe('Es este fin de semana');
  });

  it('sin fecha o ya pasado, nada', () => {
    expect(cuentaAtras({ ...final, fechaPrevista: null }, '2026-12-28')).toBeNull();
    expect(cuentaAtras(final, '2027-01-10')).toBeNull();
  });
});
