import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '@core/auth/auth.service';
import { JornadasGrupoComponent } from '@shared/components/jornadas-grupo/jornadas-grupo.component';
import { MensajeEstadoComponent } from '@shared/components/mensaje-estado/mensaje-estado.component';
import { TablaClasificacionComponent } from '@shared/components/tabla-clasificacion/tabla-clasificacion.component';
import { CalendarioFaseComponent } from '../../components/calendario-fase/calendario-fase.component';
import { FaseCalendarioComponent } from '../../components/fase-calendario/fase-calendario.component';
import { CaminoTemporadaComponent } from '../../components/camino-temporada/camino-temporada.component';
import { ComoLlegamosComponent } from '../../components/como-llegamos/como-llegamos.component';
import { ConvocatoriaPendienteComponent } from '../../components/convocatoria-pendiente/convocatoria-pendiente.component';
import { ConvocatoriaJornadaComponent } from '../../components/convocatoria-jornada/convocatoria-jornada.component';
import { ProximaFaseComponent } from '../../components/proxima-fase/proxima-fase.component';
import { ProximoPartidoComponent } from '../../components/proximo-partido/proximo-partido.component';
import { DatosInicioService } from '../../services/datos-inicio.service';

/**
 * Portada: próximo partido, su convocatoria (o cómo llegamos, si aún no está publicada), la
 * clasificación con los últimos resultados del grupo o el camino hasta la eliminatoria, y el
 * calendario.
 */
@Component({
  selector: 'ctp-inicio-page',
  imports: [
    RouterLink,
    MensajeEstadoComponent,
    JornadasGrupoComponent,
    TablaClasificacionComponent,
    CalendarioFaseComponent,
    CaminoTemporadaComponent,
    ComoLlegamosComponent,
    FaseCalendarioComponent,
    ConvocatoriaJornadaComponent,
    ConvocatoriaPendienteComponent,
    ProximaFaseComponent,
    ProximoPartidoComponent,
  ],
  providers: [DatosInicioService],
  templateUrl: './inicio-page.component.html',
  styleUrl: './inicio-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InicioPageComponent {
  protected readonly datos = inject(DatosInicioService);
  protected readonly auth = inject(AuthService);
}
