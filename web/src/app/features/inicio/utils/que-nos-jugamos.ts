import type { Fase } from '@data-access/competiciones/interfaces/fase.interface';

const MIXTO_DOBLE = 'Si acaba empatada en todo (puntos, sets y juegos), el mixto vale doble.';

/** Qué da ganar o perder la fase previa en cada categoría (normativa, punto 4.3). */
const PREVIA_POR_CATEGORIA: Readonly<Record<number, readonly string[]>> = {
  1: ['Si ganamos, jugamos el Máster Zonal Oro.', 'Si perdemos, el Máster Zonal Plata.'],
  2: [
    'Si ganamos, jugamos el Máster Zonal Bronce.',
    'Si perdemos, jugamos el play-off final para mantener la división.',
  ],
  3: ['Si ganamos, jugamos el play-off final para subir de división.'],
};

/** La categoría de la fase previa, si su nombre la lleva («…, 2ª Categoría, …»). */
function categoria(nombre: string): number | null {
  const encontrada = /(\d+)\s*[ªº]?\s*categor[ií]a/i.exec(nombre);
  return encontrada ? Number(encontrada[1]) : null;
}

/**
 * Lo que nos jugamos en el partido de una eliminatoria, en frases cortas para la tarjeta del
 * próximo partido; vacío en las fases de liga. Sale de la normativa: retos (4.1.2), fase previa
 * de play-off (4.2 y 4.3), play-off final y Masters (4.3) y el mixto doble (5.10.6).
 */
export function queNosJugamos(fase: Pick<Fase, 'tipo' | 'nombre'>): readonly string[] {
  switch (fase.tipo) {
    case 'retos':
      return ['Partido único: quien gana juega la Clausura en la división de arriba.', MIXTO_DOBLE];
    case 'previa_playoff': {
      const numero = categoria(fase.nombre);
      return (
        (numero !== null ? PREVIA_POR_CATEGORIA[numero] : undefined) ?? [
          'Partido único: según el resultado, vamos a un Máster Zonal o al play-off final.',
        ]
      );
    }
    case 'playoff':
      return [
        'Partido único: quien gana juega la próxima temporada en la división de arriba.',
        MIXTO_DOBLE,
      ];
    case 'masters':
      return ['El campeón y el subcampeón del Máster Zonal juegan el Máster Comunidad.'];
    case 'apertura':
    case 'clausura':
      return [];
  }
}
