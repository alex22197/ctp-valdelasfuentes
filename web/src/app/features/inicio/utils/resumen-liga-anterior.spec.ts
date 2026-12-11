import type { FilaClasificacion } from '@data-access/clasificacion/interfaces/fila-clasificacion.interface';
import { resumenLigaAnterior } from './resumen-liga-anterior';

const fila = (posicion: number | null, esNuestro = false): FilaClasificacion => ({
  posicion,
  equipo: { id: `e${posicion}`, nombre: `Equipo ${posicion}`, esNuestro },
  puntos: 0,
  ganados: 0,
  empatados: 0,
  perdidos: 0,
  partidosFavor: null,
  partidosContra: null,
  actualizadaEn: null,
});

describe('resumenLigaAnterior', () => {
  it('dice en qué puesto acabamos, con el nombre corto de la fase', () => {
    const filas = [fila(1), fila(2), fila(3, true), fila(4)];
    expect(resumenLigaAnterior('Clausura, 4ª División, zona 1', filas)).toBe(
      'En la Clausura quedamos 3.º de 4.',
    );
  });

  it('sin nosotros en la tabla o sin puesto, nada', () => {
    expect(resumenLigaAnterior('Clausura', [fila(1), fila(2)])).toBeNull();
    expect(resumenLigaAnterior('Clausura', [fila(null, true)])).toBeNull();
    expect(resumenLigaAnterior('Clausura', [])).toBeNull();
  });
});
