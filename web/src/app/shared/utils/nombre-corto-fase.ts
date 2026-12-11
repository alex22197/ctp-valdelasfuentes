/**
 * El nombre de una fase sin la división ni la zona, que son las mismas toda la temporada:
 * «Apertura, 4ª División, zona 1» queda en «Apertura».
 */
export function nombreCortoFase(nombre: string): string {
  const corto = nombre.split(',')[0].trim();
  return corto === '' ? nombre : corto;
}
