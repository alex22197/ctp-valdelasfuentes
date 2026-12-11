import { iniciales, inicialesDistintas } from './iniciales';

describe('iniciales', () => {
  it('toma la inicial de las dos primeras palabras', () => {
    expect(iniciales('Marta Prieto')).toBe('MP');
    expect(iniciales('Ivan G')).toBe('IG');
    expect(iniciales('  marta   morales ')).toBe('MM');
  });

  it('con una sola palabra usa sus dos primeras letras, con tildes', () => {
    expect(iniciales('Sergio')).toBe('Se');
    expect(iniciales('Álvaro')).toBe('Ál');
  });

  it('no se rompe con un nombre vacío', () => {
    expect(iniciales('')).toBe('?');
  });

  it('con más largo, alarga la segunda palabra o la única', () => {
    expect(iniciales('Marta Morales', 3)).toBe('MMo');
    expect(iniciales('Jorge', 3)).toBe('Jor');
  });
});

describe('inicialesDistintas', () => {
  it('alarga solo las que coinciden', () => {
    const resultado = inicialesDistintas([
      'Joel',
      'Jorge',
      'Marta Morales',
      'Marta Muro',
      'Sergio',
    ]);
    expect([...resultado.values()]).toEqual(['Joe', 'Jor', 'MMo', 'MMu', 'Se']);
  });

  it('sigue alargando si aún coinciden, hasta cuatro letras', () => {
    expect([...inicialesDistintas(['Marta', 'Martina']).values()]).toEqual(['Mart', 'Mart']);
    expect([...inicialesDistintas(['Ana', 'Andrea']).values()]).toEqual(['Ana', 'And']);
  });

  it('las que ya son distintas no cambian', () => {
    expect([...inicialesDistintas(['Alex', 'Álvaro', 'Ivan', 'Ivan G']).values()]).toEqual([
      'Al',
      'Ál',
      'Iv',
      'IG',
    ]);
  });
});
