import { queNosJugamos } from './que-nos-jugamos';

describe('queNosJugamos', () => {
  it('en las ligas no hay nada en juego que explicar', () => {
    expect(queNosJugamos({ tipo: 'apertura', nombre: 'Apertura, 4ª División, zona 1' })).toEqual(
      [],
    );
    expect(queNosJugamos({ tipo: 'clausura', nombre: 'Clausura' })).toEqual([]);
  });

  it('en la fase previa depende de la categoría del nombre', () => {
    expect(
      queNosJugamos({
        tipo: 'previa_playoff',
        nombre: 'Fase previa de play-off, 2ª Categoría, zona 1',
      }),
    ).toEqual([
      'Si ganamos, jugamos el Máster Zonal Bronce.',
      'Si perdemos, jugamos el play-off final para mantener la división.',
    ]);
    expect(queNosJugamos({ tipo: 'previa_playoff', nombre: 'Previa, 1 categoria' })[0]).toBe(
      'Si ganamos, jugamos el Máster Zonal Oro.',
    );
  });

  it('sin categoría conocida, una frase general', () => {
    expect(queNosJugamos({ tipo: 'previa_playoff', nombre: 'Fase previa de play-off' })).toEqual([
      'Partido único: según el resultado, vamos a un Máster Zonal o al play-off final.',
    ]);
    expect(queNosJugamos({ tipo: 'previa_playoff', nombre: '7ª Categoría' })).toHaveLength(1);
  });

  it('en retos y play-off final recuerda que el mixto puede valer doble', () => {
    expect(queNosJugamos({ tipo: 'retos', nombre: 'Retos' })).toHaveLength(2);
    expect(queNosJugamos({ tipo: 'playoff', nombre: 'Play-off' })[1]).toContain(
      'el mixto vale doble',
    );
  });

  it('en el play-off final en casa defendemos nuestra división', () => {
    expect(
      queNosJugamos({ tipo: 'playoff', nombre: 'Play-off final, 4ª División, zona 1' }, 'local'),
    ).toEqual([
      'Si ganamos, seguimos en 4ª División la próxima temporada.',
      'Si perdemos, bajamos a 5ª División.',
      'Si acaba empatada en todo (puntos, sets y juegos), el mixto vale doble.',
    ]);
  });

  it('en el play-off final fuera intentamos subir', () => {
    expect(
      queNosJugamos({ tipo: 'playoff', nombre: 'Play-off final, 4ª División' }, 'visitante'),
    ).toEqual([
      'Si ganamos, subimos a 3ª División la próxima temporada.',
      'Si perdemos, seguimos en 4ª División.',
      'Si acaba empatada en todo (puntos, sets y juegos), el mixto vale doble.',
    ]);
  });

  it('sin división en el nombre, la frase general del play-off final', () => {
    expect(queNosJugamos({ tipo: 'playoff', nombre: 'Play-off final' }, 'local')[0]).toBe(
      'Partido único: quien gana juega la próxima temporada en la división de arriba.',
    );
  });

  it('en los Masters, quién pasa al de la Comunidad', () => {
    expect(queNosJugamos({ tipo: 'masters', nombre: 'Máster Zonal' })).toEqual([
      'El campeón y el subcampeón del Máster Zonal juegan el Máster Comunidad.',
    ]);
  });
});
