import { ChangeDetectionStrategy, Component, computed, input, linkedSignal } from '@angular/core';
import type { JornadaJugada } from '@data-access/estadisticas/interfaces/jornada-jugada.interface';
import type { FilaCuadricula } from '../../interfaces/fila-cuadricula.interface';
import { agruparResultados } from '../../utils/tira-resultados';
import { FichaJornadaComponent } from '../ficha-jornada/ficha-jornada.component';

/**
 * Las jornadas jugadas como una tira de marcadores, en su orden y por fase: verde si ganamos,
 * gris si empatamos y rojo si perdimos, como en el calendario. Al tocar una sale su ficha
 * debajo, con cada partido; por defecto, la última.
 */
@Component({
  selector: 'ctp-resultados-jornadas',
  imports: [FichaJornadaComponent],
  templateUrl: './resultados-jornadas.component.html',
  styleUrl: './resultados-jornadas.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResultadosJornadasComponent {
  readonly jornadas = input.required<readonly JornadaJugada[]>();
  /** Filas de la cuadrícula de las mismas jornadas, para la ficha de la elegida. */
  readonly filas = input.required<readonly FilaCuadricula[]>();

  protected readonly grupos = computed(() => agruparResultados(this.jornadas()));

  /** Jornada elegida; vuelve a la última cuando cambian las jornadas (otra fase). */
  protected readonly elegida = linkedSignal(() => this.jornadas().at(-1)?.confrontacionId ?? null);

  protected readonly detalle = computed(
    () => this.filas().find((fila) => fila.confrontacionId === this.elegida()) ?? null,
  );
}
