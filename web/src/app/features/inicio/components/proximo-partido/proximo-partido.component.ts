import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { etiquetaEstadoJornada } from '@data-access/confrontaciones/estado-jornada';
import type { ConfrontacionNuestroEquipo } from '@data-access/confrontaciones/interfaces/confrontacion-nuestro-equipo.interface';
import { IconoComponent } from '@shared/components/icono/icono.component';
import { FechaConfrontacionPipe } from '@shared/pipes/fecha-confrontacion.pipe';
import { SedePipe } from '@shared/pipes/sede.pipe';
import { fechaIsoEnMadrid } from '@shared/utils/fechas';
import { nombreCortoFase } from '@shared/utils/nombre-corto-fase';
import { cuentaAtras } from '../../utils/cuenta-atras';

/**
 * Bloque principal de la portada: el próximo partido dibujado sobre una pista,
 * con la red separando a los dos equipos.
 */
@Component({
  selector: 'ctp-proximo-partido',
  imports: [IconoComponent, FechaConfrontacionPipe, SedePipe],
  templateUrl: './proximo-partido.component.html',
  styleUrl: './proximo-partido.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProximoPartidoComponent {
  readonly confrontacion = input.required<ConfrontacionNuestroEquipo>();
  /** La fase, para presentar un partido sin número de jornada (un reto, una eliminatoria). */
  readonly nombreFase = input<string | null>(null);
  /** En una eliminatoria, qué da ganarla o perderla, en frases cortas; vacío en una liga. */
  readonly queNosJugamos = input<readonly string[]>([]);

  /** Los partidos de esta temporada contra el mismo rival, una frase por cada uno. */
  readonly antecedentes = input<readonly string[]>([]);
  /** Hoy en Madrid (AAAA-MM-DD). */
  readonly hoy = input(fechaIsoEnMadrid(new Date()));

  protected readonly cuentaAtras = computed(() => cuentaAtras(this.confrontacion(), this.hoy()));

  /** «Próximo partido, jornada 2» o, sin jornada, con el nombre corto de la fase. */
  protected readonly antetitulo = computed(() => {
    const jornada = this.confrontacion().jornada;
    const fase = this.nombreFase();
    if (jornada) {
      return `Próximo partido, jornada ${jornada}`;
    }
    return fase ? `Próximo partido: ${nombreCortoFase(fase)}` : 'Próximo partido';
  });

  /** «Aplazada» o «Suspendida» junto a la fecha, que entonces suele estar por confirmar. */
  protected readonly etiquetaEstado = computed(() =>
    etiquetaEstadoJornada(this.confrontacion().estado),
  );
}
