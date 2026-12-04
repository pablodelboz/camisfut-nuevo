/**
 * Representa la valoración que deja un usuario sobre una camiseta
 */
export interface Valoracion {
  id?: number;
  idProducto: number;
  idUsuario: number;
  // Puntuación de 1 a 5
  puntuacion: number;
  comentario: string;
}
