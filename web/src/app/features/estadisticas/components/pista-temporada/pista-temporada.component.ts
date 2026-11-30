import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { ResumenTemporada } from '../../interfaces/resumen-temporada.interface';
import { tamanoBolas } from '../../utils/resumen-temporada';

/** Milisegundos entre una bola y la siguiente al aparecer, y el tope para que no se alargue. */
const PASO_APARICION = 16;
const TOPE_APARICION = 480;

/**
 * La temporada sobre una pista: cada bola es un partido de una pareja. Al otro lado de la red,
 * las que pasaron (ganados, en amarillo); en nuestro campo, pegadas a la red, las que no
 * (perdidos, solo el contorno). Las cifras dicen lo mismo que las bolas, que son un dibujo.
 */
@Component({
  selector: 'ctp-pista-temporada',
  templateUrl: './pista-temporada.component.html',
  styleUrl: './pista-temporada.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PistaTemporadaComponent {
  readonly resumen = input.required<ResumenTemporada>();

  protected readonly tamano = computed(() => tamanoBolas(this.resumen()));
  protected readonly ganadas = computed(() => indices(this.resumen().ganados));
  protected readonly perdidas = computed(() => indices(this.resumen().perdidos));

  /** Las bolas aparecen una detrás de otra; a partir de cierto número, todas a la vez. */
  protected retraso(indice: number): number {
    return Math.min(indice * PASO_APARICION, TOPE_APARICION);
  }
}

function indices(cuantos: number): number[] {
  return Array.from({ length: cuantos }, (_, indice) => indice);
}
