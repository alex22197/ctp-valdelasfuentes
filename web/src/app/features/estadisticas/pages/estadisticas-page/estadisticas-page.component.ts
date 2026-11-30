import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { provideEchartsCore } from 'ngx-echarts';
import { MensajeEstadoComponent } from '@shared/components/mensaje-estado/mensaje-estado.component';
import { TemaGraficasService } from '@shared/services/tema-graficas.service';
import { echarts } from '@shared/utils/graficas/echarts-configurado';
import { BarraResaltadoComponent } from '../../components/barra-resaltado/barra-resaltado.component';
import { BarrasBalanceComponent } from '../../components/barras-balance/barras-balance.component';
import { EvolucionTemporadaComponent } from '../../components/evolucion-temporada/evolucion-temporada.component';
import { FiltroFaseComponent } from '../../components/filtro-fase/filtro-fase.component';
import { MapaFormaComponent } from '../../components/mapa-forma/mapa-forma.component';
import { NosotrosContraGrupoComponent } from '../../components/nosotros-contra-grupo/nosotros-contra-grupo.component';
import { ParejasRepetidasComponent } from '../../components/parejas-repetidas/parejas-repetidas.component';
import { PistaTemporadaComponent } from '../../components/pista-temporada/pista-temporada.component';
import { QuienConQuienComponent } from '../../components/quien-con-quien/quien-con-quien.component';
import { QuimicaParejasComponent } from '../../components/quimica-parejas/quimica-parejas.component';
import { RankingJugadoresComponent } from '../../components/ranking-jugadores/ranking-jugadores.component';
import { RendimientoPuestosComponent } from '../../components/rendimiento-puestos/rendimiento-puestos.component';
import { ResultadosJornadasComponent } from '../../components/resultados-jornadas/resultados-jornadas.component';
import { RevesDriveComponent } from '../../components/reves-drive/reves-drive.component';
import { DatosEquipoService } from '../../services/datos-equipo.service';
import { DatosEstadisticasService } from '../../services/datos-estadisticas.service';

/**
 * Estadísticas del equipo. Arriba, lo que se entiende de un vistazo: la pista de la temporada
 * (cada bola, un partido) y la tira de resultados jornada a jornada. Debajo, el detalle:
 * nosotros contra el grupo, evolución, mapa de forma, por partido, casa y fuera, partidos
 * ajustados, ranking con rachas, revés contra drive, quién con quién, parejas más repetidas y
 * química de parejas. Tocar a un jugador lo resalta en todas las gráficas. ECharts se carga
 * solo con esta página.
 */
@Component({
  selector: 'ctp-estadisticas-page',
  imports: [
    MensajeEstadoComponent,
    BarraResaltadoComponent,
    BarrasBalanceComponent,
    EvolucionTemporadaComponent,
    FiltroFaseComponent,
    MapaFormaComponent,
    NosotrosContraGrupoComponent,
    ParejasRepetidasComponent,
    PistaTemporadaComponent,
    QuienConQuienComponent,
    QuimicaParejasComponent,
    RankingJugadoresComponent,
    RendimientoPuestosComponent,
    ResultadosJornadasComponent,
    RevesDriveComponent,
  ],
  providers: [
    DatosEstadisticasService,
    DatosEquipoService,
    TemaGraficasService,
    provideEchartsCore({ echarts }),
  ],
  templateUrl: './estadisticas-page.component.html',
  styleUrl: './estadisticas-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.con-resaltado]': 'datos.resaltado() !== null' },
})
export class EstadisticasPageComponent {
  protected readonly datos = inject(DatosEstadisticasService);
  protected readonly equipo = inject(DatosEquipoService);
}
