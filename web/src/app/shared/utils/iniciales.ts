const MAXIMO_LETRAS = 4;

/** Las primeras `cuantas` letras de una palabra, con la primera en mayúscula (y con tildes). */
function principio(palabra: string, cuantas: number): string {
  const letras = [...palabra].slice(0, cuantas);
  return letras.length === 0 ? '' : letras[0].toUpperCase() + letras.slice(1).join('');
}

/**
 * Iniciales para el círculo de una ficha de jugador: «Marta Prieto» → «MP», «Ivan G» → «IG»
 * y, con una sola palabra, sus dos primeras letras: «Sergio» → «Se», «Álvaro» → «Ál».
 * Con `largo` mayor se alargan para distinguir a dos que coinciden: «Marta Morales» → «MMo»,
 * «Jorge» → «Jor».
 */
export function iniciales(nombre: string, largo = 2): string {
  const [primera, segunda] = nombre.trim().split(/\s+/).filter(Boolean);
  if (!primera) {
    return '?';
  }
  if (!segunda) {
    return principio(primera, largo);
  }
  return principio(primera, 1) + principio(segunda, largo - 1);
}

/**
 * Las iniciales de cada nombre de una lista, alargando solo las que coinciden hasta que dejan
 * de coincidir (o llegan a 4 letras): en una misma plantilla no hay dos círculos iguales.
 */
export function inicialesDistintas(nombres: readonly string[]): ReadonlyMap<string, string> {
  const largos = new Map(nombres.map((nombre) => [nombre, 2]));
  for (let vuelta = 2; vuelta < MAXIMO_LETRAS; vuelta++) {
    const porIniciales = new Map<string, string[]>();
    for (const [nombre, largo] of largos) {
      const clave = iniciales(nombre, largo);
      porIniciales.set(clave, [...(porIniciales.get(clave) ?? []), nombre]);
    }
    const repetidos = [...porIniciales.values()].filter((grupo) => grupo.length > 1).flat();
    if (repetidos.length === 0) {
      break;
    }
    for (const nombre of repetidos) {
      largos.set(nombre, (largos.get(nombre) ?? 2) + 1);
    }
  }
  return new Map([...largos].map(([nombre, largo]) => [nombre, iniciales(nombre, largo)]));
}
