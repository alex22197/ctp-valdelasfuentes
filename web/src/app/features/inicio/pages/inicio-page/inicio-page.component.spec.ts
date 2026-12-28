import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '@core/auth/auth.service';
import type { PartidoAlineacion } from '@data-access/alineaciones/interfaces/partido-alineacion.interface';
import type { ComoLlegamos } from '../../interfaces/como-llegamos.interface';
import { DatosInicioService } from '../../services/datos-inicio.service';
import { comoLlegamos } from '../../utils/como-llegamos';
import { clausura, final, jugados, playoff } from '../../utils/temporada.fixture';
import { InicioPageComponent } from './inicio-page.component';

const mixto: PartidoAlineacion = {
  id: 'x1',
  tipo: 'mixto',
  numero: 1,
  reves: { id: 'rocio', nombreMostrar: 'Rocio' },
  drive: null,
};

const cargado = { isLoading: signal(false), error: signal(undefined) };

async function pintar(
  alineacion: readonly PartidoAlineacion[],
  llegamos: ComoLlegamos | null,
): Promise<HTMLElement> {
  const datos = {
    faseActual: cargado,
    calendario: cargado,
    alineacion: cargado,
    clasificacion: cargado,
    fase: signal({ fase: playoff }),
    faseProxima: signal(playoff),
    faseClasificacion: signal(clausura),
    proximaConfrontacion: signal(final),
    queNosJugamos: signal([]),
    antecedentes: signal([]),
    partidosAlineacion: signal(alineacion),
    idsComodines: signal(new Set()),
    comoLlegamos: signal(llegamos),
    filasClasificacion: signal([]),
    caminoTemporada: signal([]),
    calendarioPorFase: signal([]),
  };
  TestBed.configureTestingModule({
    providers: [provideRouter([]), { provide: AuthService, useValue: { esGestor: signal(false) } }],
  });
  TestBed.overrideComponent(InicioPageComponent, {
    set: { providers: [{ provide: DatosInicioService, useValue: datos }] },
  });
  const fixture = TestBed.createComponent(InicioPageComponent);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('InicioPageComponent', () => {
  it('sin convocatoria publicada, enseña cómo llegamos', async () => {
    const pagina = await pintar([], comoLlegamos(jugados, 'local'));
    expect(pagina.querySelector('ctp-como-llegamos')?.textContent).toContain('Último partido');
    expect(pagina.querySelector('ctp-convocatoria-pendiente')).toBeNull();
  });

  it('publicada, la alineación ocupa su sitio', async () => {
    const pagina = await pintar([mixto], comoLlegamos(jugados, 'local'));
    expect(pagina.querySelector('ctp-convocatoria-jornada')?.textContent).toContain('Rocio');
    expect(pagina.querySelector('ctp-como-llegamos')).toBeNull();
  });

  it('sin nada jugado todavía, las pistas vacías', async () => {
    const pagina = await pintar([], null);
    expect(pagina.querySelector('ctp-convocatoria-pendiente')).not.toBeNull();
  });
});
