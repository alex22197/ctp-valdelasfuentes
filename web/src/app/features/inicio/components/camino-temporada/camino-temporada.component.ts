import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { PasoCamino } from '../../interfaces/paso-camino.interface';

/** De la última liga al próximo partido, fase a fase, sobre una línea. */
@Component({
  selector: 'ctp-camino-temporada',
  templateUrl: './camino-temporada.component.html',
  styleUrl: './camino-temporada.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaminoTemporadaComponent {
  readonly pasos = input.required<readonly PasoCamino[]>();

  /** El resultado en palabras, junto al marcador: el color del punto no basta. */
  protected readonly nombreResultado = {
    victoria: 'Victoria ',
    empate: 'Empate ',
    derrota: 'Derrota ',
    liga: '',
    pendiente: '',
  } as const;
}
