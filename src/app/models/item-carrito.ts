import { Producto } from './producto';

/**
 * Una línea del carrito: un producto y cuántas unidades lleva
 */
export interface ItemCarrito {
  producto: Producto;
  cantidad: number;
}
