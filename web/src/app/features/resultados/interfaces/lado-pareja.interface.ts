/** Un lado de la pista con quién lo juega, para enseñarlo en la tarjeta del partido. */
export interface LadoPareja {
  readonly lado: 'Revés' | 'Drive';
  /** `null`: nadie colocado en ese lado. */
  readonly nombre: string | null;
}
