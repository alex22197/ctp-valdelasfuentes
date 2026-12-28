import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { fechaIsoEnMadrid } from '@shared/utils/fechas';
import type { ComoLlegamos } from '../../interfaces/como-llegamos.interface';
import { FilaCalendarioComponent } from '../fila-calendario/fila-calendario.component';

/**
 * Cómo llega el equipo al próximo partido: el último jugado, los últimos resultados y el balance
 * en casa o fuera. Ocupa el sitio de la alineación mientras el capitán no la publica.
 */
@Component({
  selector: 'ctp-como-llegamos',
  imports: [FilaCalendarioComponent],
  templateUrl: './como-llegamos.component.html',
  styleUrl: './como-llegamos.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComoLlegamosComponent {
  readonly datos = input.required<ComoLlegamos>();
  /** Hoy en Madrid (AAAA-MM-DD). */
  readonly hoy = input(fechaIsoEnMadrid(new Date()));

  /** Las tres cifras del balance, o ninguna si aún no hemos jugado en ese sitio. */
  protected readonly cifras = computed(() => {
    const { victorias, empates, derrotas } = this.datos().balance;
    if (victorias + empates + derrotas === 0) {
      return [];
    }
    return [
      { tipo: 'victoria', numero: victorias, nombre: victorias === 1 ? 'victoria' : 'victorias' },
      { tipo: 'empate', numero: empates, nombre: empates === 1 ? 'empate' : 'empates' },
      { tipo: 'derrota', numero: derrotas, nombre: derrotas === 1 ? 'derrota' : 'derrotas' },
    ];
  });
}
