import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import type { Fase } from '@data-access/competiciones/interfaces/fase.interface';
import { nombreCortoFase } from '@shared/utils/nombre-corto-fase';

/**
 * Píldoras para elegir «Toda la liga» o una de sus fases, en una sola fila que se desliza si
 * no cabe. Las fases van con su nombre corto («Apertura»): la división y la zona no cambian.
 */
@Component({
  selector: 'ctp-filtro-fase',
  templateUrl: './filtro-fase.component.html',
  styleUrl: './filtro-fase.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FiltroFaseComponent {
  readonly fases = input.required<readonly Fase[]>();
  /** Fase elegida; `null` es toda la liga. */
  readonly seleccion = model<string | null>(null);

  protected readonly opciones = computed(() =>
    this.fases().map((fase) => ({ id: fase.id, nombre: nombreCortoFase(fase.nombre) })),
  );
}
