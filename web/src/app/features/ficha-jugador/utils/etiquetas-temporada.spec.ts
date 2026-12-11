import type { FilaTemporada } from '../interfaces/fila-temporada.interface';
import { etiquetasTemporada } from './etiquetas-temporada';

const fila = (jornada: number | null): FilaTemporada => ({
  confrontacionId: `c${jornada}`,
  jornada,
  rival: 'Rival',
  condicion: 'local',
  resultado: 'ganado',
  detalle: null,
  marcador: null,
  diferenciaJuegos: 1,
  esWo: false,
});

describe('etiquetasTemporada', () => {
  it('pone el nombre corto de la fase bajo su primera jornada', () => {
    expect(
      etiquetasTemporada([
        { nombre: 'Apertura, 4ª División, zona 1', filas: [fila(1), fila(2)] },
        { nombre: 'Retos de descenso, 4ª División', filas: [fila(null)] },
        { nombre: 'Clausura, 4ª División, zona 1', filas: [fila(1)] },
      ]),
    ).toEqual(['J1\n{fase|Apertura}', 'J2', '{fase|Reto}', 'J1\n{fase|Clausura}']);
  });

  it('las eliminatorias llevan un nombre que cabe bajo una barra', () => {
    const una = (nombre: string): string[] => etiquetasTemporada([{ nombre, filas: [fila(null)] }]);
    expect(una('Fase previa de play-off, 2ª Categoría, zona 1')).toEqual(['{fase|Previa}']);
    expect(una('Play-off final')).toEqual(['{fase|Play-off}']);
    expect(una('Máster Zonal Bronce')).toEqual(['{fase|Máster}']);
    expect(una('Copa de invierno, zona 1')).toEqual(['{fase|Copa}']);
  });

  it('sin fases, ninguna etiqueta', () => {
    expect(etiquetasTemporada([])).toEqual([]);
  });
});
