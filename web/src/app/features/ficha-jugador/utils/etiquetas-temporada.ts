import { nombreCortoFase } from '@shared/utils/nombre-corto-fase';
import type { FaseTemporada } from '../interfaces/fase-temporada.interface';

/** Nombre muy corto de una eliminatoria, para una sola barra: «Reto», «Previa», «Play-off». */
const CORTOS: readonly (readonly [RegExp, string])[] = [
  [/^retos?\b/i, 'Reto'],
  [/previa/i, 'Previa'],
  [/play-?off/i, 'Play-off'],
  [/m[aá]sters?/i, 'Máster'],
];

function nombreEliminatoria(nombre: string): string {
  const corto = CORTOS.find(([patron]) => patron.test(nombre));
  return corto ? corto[1] : nombreCortoFase(nombre).split(' ')[0];
}

/**
 * Las etiquetas del eje de «Su temporada», una por jornada: «J1», «J2»… y, bajo la primera de
 * cada fase, su nombre corto en letra pequeña (estilo `fase` de ECharts), para que las «J1» de
 * la Apertura y de la Clausura no se confundan. Una jornada sin número (un reto, una
 * eliminatoria) lleva un nombre muy corto de su fase, que cabe bajo una sola barra.
 */
export function etiquetasTemporada(fases: readonly FaseTemporada[]): string[] {
  return fases.flatMap((fase) => {
    const nombre = nombreCortoFase(fase.nombre);
    return fase.filas.map((fila, indice) => {
      if (fila.jornada === null) {
        return `{fase|${nombreEliminatoria(fase.nombre)}}`;
      }
      return indice === 0 ? `J${fila.jornada}\n{fase|${nombre}}` : `J${fila.jornada}`;
    });
  });
}
