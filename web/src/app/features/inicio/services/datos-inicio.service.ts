import { Injectable, computed, inject, resource } from '@angular/core';
import { AlineacionesService } from '@data-access/alineaciones/alineaciones.service';
import { ClasificacionService } from '@data-access/clasificacion/clasificacion.service';
import { CompeticionesService } from '@data-access/competiciones/competiciones.service';
import { estadoFase } from '@data-access/competiciones/estado-fase';
import { TIPOS_CON_CLASIFICACION } from '@data-access/competiciones/fase-actual';
import type { EstadoFase } from '@data-access/competiciones/interfaces/estado-fase.type';
import type { Fase } from '@data-access/competiciones/interfaces/fase.interface';
import {
  aplanarCalendario,
  conFaseActual,
  masRecientePrimero,
  ultimaDisputada,
} from '@data-access/confrontaciones/calendario-competicion';
import { ConfrontacionesService } from '@data-access/confrontaciones/confrontaciones.service';
import {
  agruparPorJornada,
  ultimaJornadaConResultados,
} from '@data-access/confrontaciones/jornadas-grupo';
import { elegirProximaConfrontacion } from '@data-access/confrontaciones/proxima-confrontacion';
import { JugadoresService } from '@data-access/jugadores/jugadores.service';
import { fechaIsoEnMadrid } from '@shared/utils/fechas';
import { antecedentesRival } from '../utils/antecedentes-rival';
import { caminoTemporada } from '../utils/camino-temporada';
import { comoLlegamos } from '../utils/como-llegamos';
import { queNosJugamos } from '../utils/que-nos-jugamos';
import { partidosJugados } from '../utils/partidos-jugados';

/**
 * Datos de la página de inicio y sus dependencias: primero la fase actual, después su
 * clasificación y calendario, y por último la alineación del próximo partido.
 * Se provee en la propia página, así que vive y muere con ella.
 */
@Injectable()
export class DatosInicioService {
  private readonly competiciones = inject(CompeticionesService);
  private readonly clasificaciones = inject(ClasificacionService);
  private readonly confrontaciones = inject(ConfrontacionesService);
  private readonly alineaciones = inject(AlineacionesService);
  private readonly jugadores = inject(JugadoresService);

  readonly faseActual = resource({
    loader: () => this.competiciones.obtenerFaseActual(),
  });

  readonly fase = computed(() => (this.faseActual.hasValue() ? this.faseActual.value() : null));

  /** La fase del próximo partido: casi siempre la actual, salvo un aplazado de la anterior. */
  readonly faseProxima = computed(() => {
    const id = this.proximaConfrontacion()?.id;
    const grupo = this.porFase().find((g) => g.confrontaciones.some((c) => c.id === id));
    return grupo?.fase ?? this.fase()?.fase ?? null;
  });

  /** Qué da ganar o perder el próximo partido, si es de una eliminatoria. */
  readonly queNosJugamos = computed(() => {
    const fase = this.faseProxima();
    return fase ? queNosJugamos(fase, this.proximaConfrontacion()?.condicion ?? null) : [];
  });

  /** Lo jugado antes del próximo partido: él no cuenta, aunque la liga ya publique su marcador. */
  private readonly jugados = computed(() => {
    const idProxima = this.proximaConfrontacion()?.id;
    return partidosJugados(this.porFase()).filter((p) => p.confrontacion.id !== idProxima);
  });

  /** Cómo llegamos al próximo partido; `null` sin próximo partido o sin nada jugado. */
  readonly comoLlegamos = computed(() => {
    const proxima = this.proximaConfrontacion();
    return proxima && comoLlegamos(this.jugados(), proxima.condicion);
  });

  /** Lo que pasó esta temporada contra el próximo rival. */
  readonly antecedentes = computed(() => {
    const proxima = this.proximaConfrontacion();
    return proxima ? antecedentesRival(this.jugados(), proxima.rival.id) : [];
  });

  /**
   * Durante una eliminatoria, las fases desde la última liga: su tabla ya no cambia y los
   * resultados del grupo dejan de interesar. `null` en una liga.
   */
  readonly caminoTemporada = computed(() => {
    const actual = this.fase()?.fase;
    const liga = this.faseClasificacion();
    if (!actual || !liga || TIPOS_CON_CLASIFICACION.includes(actual.tipo)) {
      return null;
    }
    const calendario = conFaseActual(this.porFase(), actual);
    return caminoTemporada(calendario, liga, this.filasClasificacion(), actual);
  });

  /** La fase cuya clasificación se enseña: en los retos, la de la apertura. */
  readonly faseClasificacion = computed(() => this.fase()?.faseClasificacion ?? null);

  readonly clasificacion = resource({
    params: () => this.faseClasificacion()?.id,
    loader: ({ params: idFase }) => this.clasificaciones.obtenerClasificacion(idFase),
  });

  /** Todos los enfrentamientos del grupo, para enseñar bajo la tabla los últimos resultados. */
  private readonly enfrentamientosGrupo = resource({
    params: () => this.faseClasificacion()?.id,
    loader: ({ params: idFase }) => this.confrontaciones.obtenerEnfrentamientosDelGrupo(idFase),
  });

  /**
   * La última jornada del grupo con algún resultado, con los de los demás equipos. `null` si
   * no hay ninguna o no se ha podido cargar: es un añadido y no merece un error en la portada.
   */
  readonly ultimaJornadaGrupo = computed(() => {
    if (!this.enfrentamientosGrupo.hasValue()) {
      return null;
    }
    const ultima = ultimaJornadaConResultados(agruparPorJornada(this.enfrentamientosGrupo.value()));
    return ultima && { ...ultima, titulo: `Resultados del grupo, ${ultima.titulo.toLowerCase()}` };
  });

  /** Las jornadas de toda la competición por fase: también las de las fases que ya terminaron. */
  readonly calendario = resource({
    params: () => this.fase()?.competicion.id,
    loader: ({ params: idCompeticion }) =>
      this.confrontaciones.obtenerCalendarioCompeticion(idCompeticion),
  });

  private readonly porFase = computed(() =>
    this.calendario.hasValue() ? this.calendario.value() : [],
  );

  /**
   * El calendario por fases para la portada, con la actual aunque aún no tenga partidos y la
   * más reciente arriba: lo próximo se ve sin bajar.
   */
  readonly calendarioPorFase = computed(() => {
    const actual = this.fase()?.fase;
    return masRecientePrimero(actual ? conFaseActual(this.porFase(), actual) : this.porFase());
  });

  readonly jornadas = computed(() => aplanarCalendario(this.porFase()));

  readonly filasClasificacion = computed(() =>
    this.clasificacion.hasValue() ? this.clasificacion.value() : [],
  );

  /** Entre todas las fases: una aplazada de la anterior sigue siendo la próxima. */
  readonly proximaConfrontacion = computed(() =>
    elegirProximaConfrontacion(this.jornadas(), fechaIsoEnMadrid(new Date())),
  );

  /** La fase que viene cuando todavía no tiene partido (los retos hasta que la liga publica el cruce). */
  readonly faseSinCruce = computed(() => {
    const actual = this.fase()?.fase;
    if (!actual || !this.calendario.hasValue()) {
      return null;
    }
    const suya = this.porFase().find((grupo) => grupo.fase.id === actual.id);
    return suya && suya.confrontaciones.length > 0 ? null : actual;
  });

  /**
   * Sin próximo partido (entre dos fases, o el día después de jugar sin resultados aún), el
   * último disputado, para que la portada no se quede vacía.
   */
  readonly ultimoPartido = computed(() =>
    ultimaDisputada(this.porFase(), fechaIsoEnMadrid(new Date())),
  );

  /** El tipo de fase del último partido, para rotularlo «Reto» si no tiene número de jornada. */
  readonly tipoFaseUltimoPartido = computed(() => {
    const ultimo = this.ultimoPartido();
    const grupo = this.porFase().find((g) => g.confrontaciones.some((c) => c.id === ultimo?.id));
    return grupo?.fase.tipo ?? 'apertura';
  });

  /** Si cada fase del calendario ya terminó, es la que se juega o viene después. */
  estadoDe(fase: Fase): EstadoFase {
    return estadoFase(fase, this.fase()?.fase ?? null, fechaIsoEnMadrid(new Date()));
  }

  /** Solo la alineación publicada: un borrador del capitán no se enseña en público. */
  readonly alineacion = resource({
    params: () => {
      const proxima = this.proximaConfrontacion();
      return proxima?.convocatoriaPublicada ? proxima.id : undefined;
    },
    loader: ({ params: idConfrontacion }) => this.alineaciones.obtenerAlineacion(idConfrontacion),
  });

  readonly partidosAlineacion = computed(() =>
    this.alineacion.hasValue() ? this.alineacion.value() : [],
  );

  /** Comodines de la competición: sus nombres en la convocatoria no llevan a ninguna ficha. */
  private readonly comodines = resource({
    params: () => this.fase()?.competicion.id,
    loader: ({ params: idCompeticion }) => this.jugadores.obtenerIdsComodines(idCompeticion),
  });

  readonly idsComodines = computed<ReadonlySet<string>>(() =>
    this.comodines.hasValue() ? this.comodines.value() : new Set(),
  );
}
