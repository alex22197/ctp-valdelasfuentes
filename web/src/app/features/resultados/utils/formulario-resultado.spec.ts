import type { SetFormulario } from '../interfaces/set-formulario.interface';
import {
  construirMarcador,
  ladosPareja,
  marcadoresIguales,
  setsFormularioDesde,
} from './formulario-resultado';

function fila(juegosNuestros: string, juegosRival: string): SetFormulario {
  return { juegosNuestros, juegosRival };
}

const vacia = fila('', '');

describe('construirMarcador', () => {
  it('ignora las filas vacías del final', () => {
    const marcador = construirMarcador('normal', null, [fila('6', '4'), fila('6', '3'), vacia]);
    expect(marcador.sets).toEqual([
      { juegosNuestros: 6, juegosRival: 4, tiebreakNuestros: null, tiebreakRival: null },
      { juegosNuestros: 6, juegosRival: 3, tiebreakNuestros: null, tiebreakRival: null },
    ]);
  });

  it('conserva una fila vacía entre dos rellenas para que la validación la señale', () => {
    const marcador = construirMarcador('normal', null, [fila('6', '4'), vacia, fila('6', '3')]);
    expect(marcador.sets).toHaveLength(3);
    expect(Number.isNaN(marcador.sets[1]?.juegosNuestros)).toBe(true);
  });

  it('un 7-6 se guarda sin puntos de tie-break', () => {
    const marcador = construirMarcador('normal', null, [fila('7', '6'), fila('6', '4')]);
    expect(marcador.sets[0]).toEqual({
      juegosNuestros: 7,
      juegosRival: 6,
      tiebreakNuestros: null,
      tiebreakRival: null,
    });
  });

  it('no envía sets en un WO ni el ganador fuera de un abandono', () => {
    expect(construirMarcador('wo_favor', true, [fila('6', '0'), vacia, vacia])).toEqual({
      resultado: 'wo_favor',
      ganado: null,
      sets: [],
    });
    expect(construirMarcador('abandono', false, [fila('2', '1'), vacia, vacia]).ganado).toBe(false);
  });
});

describe('setsFormularioDesde', () => {
  it('siempre da tres filas', () => {
    const filas = setsFormularioDesde([
      { juegosNuestros: 7, juegosRival: 6, tiebreakNuestros: 7, tiebreakRival: 5 },
    ]);
    expect(filas).toEqual([fila('7', '6'), vacia, vacia]);
  });
});

describe('marcadoresIguales', () => {
  it('compara por contenido', () => {
    const sets = [
      { juegosNuestros: 6, juegosRival: 4, tiebreakNuestros: null, tiebreakRival: null },
    ];
    expect(
      marcadoresIguales(
        { resultado: 'normal', ganado: null, sets },
        { resultado: 'normal', ganado: null, sets: [...sets] },
      ),
    ).toBe(true);
    expect(
      marcadoresIguales(
        { resultado: 'normal', ganado: null, sets },
        { resultado: 'abandono', ganado: true, sets },
      ),
    ).toBe(false);
  });
});

describe('ladosPareja', () => {
  it('dice quién juega de revés y quién de drive, aunque falte alguno', () => {
    const sergio = { id: 's', nombreMostrar: 'Sergio' };
    const jorge = { id: 'j', nombreMostrar: 'Jorge' };
    expect(ladosPareja(sergio, jorge)).toEqual([
      { lado: 'Revés', nombre: 'Sergio' },
      { lado: 'Drive', nombre: 'Jorge' },
    ]);
    expect(ladosPareja(null, jorge)).toEqual([
      { lado: 'Revés', nombre: null },
      { lado: 'Drive', nombre: 'Jorge' },
    ]);
  });
});
