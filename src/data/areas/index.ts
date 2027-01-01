import { CALIDAD } from './calidad'
import { COMPRAS } from './compras'
import type { AreaContent, AreaId, Primitive } from './tipos'

export type * from './tipos'

/** Orden de las cápsulas. */
export const AREAS: readonly AreaContent[] = [COMPRAS, CALIDAD]

export const areaById = (id: AreaId): AreaContent => (id === 'calidad' ? CALIDAD : COMPRAS)

/** Qué es cada pieza. No cambia entre áreas: cambia el ejemplo (`pieces`). */
export const PIECES: readonly { name: Primitive; what: string }[] = [
  { name: 'Proceso', what: 'El contrato: qué se vigila y quién responde.' },
  { name: 'Objeto', what: 'Lo que se comprueba.' },
  { name: 'Relación', what: 'Lo que lo une con lo demás.' },
  { name: 'Evidencia', what: 'El fragmento que lo prueba, con su página.' },
  { name: 'Regla', what: 'Lo que exige tu norma, escrito en código.' },
  { name: 'Acción', what: 'Lo que Solaris propone. No sale solo.' },
  { name: 'Revisión', what: 'Quién decide, y lo que queda registrado.' },
]
