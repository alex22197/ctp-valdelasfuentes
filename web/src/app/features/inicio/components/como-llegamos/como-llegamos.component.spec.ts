import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { ComoLlegamos } from '../../interfaces/como-llegamos.interface';
import { comoLlegamos } from '../../utils/como-llegamos';
import { jugados } from '../../utils/temporada.fixture';
import { ComoLlegamosComponent } from './como-llegamos.component';

async function pintar(datos: ComoLlegamos | null): Promise<HTMLElement> {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(ComoLlegamosComponent);
  fixture.componentRef.setInput('datos', datos);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('ComoLlegamosComponent', () => {
  it('enseña los últimos marcadores y el balance, con el resultado en palabras', async () => {
    const elemento = await pintar(comoLlegamos(jugados, 'local'));
    expect(elemento.querySelectorAll('.partido')).toHaveLength(5);
    expect(elemento.querySelector('.partido .solo-lector')?.textContent).toContain('victoria');
    expect(elemento.querySelector('.balance')?.textContent).toContain('derrotas');
  });

  it('sin partidos en ese sitio, no pinta un balance a cero', async () => {
    const elemento = await pintar(comoLlegamos(jugados.slice(0, 1), 'local'));
    expect(elemento.querySelector('.balance')).toBeNull();
    expect(elemento.querySelector('.forma')).toBeNull();
  });
});
