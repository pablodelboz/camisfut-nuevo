import { ItemCarrito } from './item-carrito';
import { Producto } from './producto';
import { calcularSubtotal, redondear } from '../utils/funciones';

/**
 * Clase Carrito: guarda las líneas del carrito y tiene toda su lógica.
 * El array de líneas es privado (encapsulación): desde fuera solo se puede
 * cambiar con los métodos de la clase.
 */
export class Carrito {
  private lineas: ItemCarrito[];

  constructor(lineas: ItemCarrito[] = []) {
    this.lineas = lineas;
  }

  /** Devuelve una copia de las líneas, para que no se puedan modificar desde fuera. */
  getLineas(): ItemCarrito[] {
    return [...this.lineas];
  }

  /** Añade una camiseta. Si ya estaba, le suma una unidad. */
  anadir(producto: Producto): void {
    const existente = this.lineas.find((linea) => linea.producto.id === producto.id);
    if (existente) {
      this.cambiarCantidad(producto.id, existente.cantidad + 1);
    } else if (producto.stock > 0) {
      this.lineas.push({ producto: producto, cantidad: 1 });
    }
  }

  /** Cambia la cantidad de una camiseta. Si llega a 0 se quita, y nunca pasa del stock. */
  cambiarCantidad(idProducto: number, cantidad: number): void {
    if (cantidad <= 0) {
      this.quitar(idProducto);
      return;
    }
    const linea = this.lineas.find((l) => l.producto.id === idProducto);
    if (linea) {
      linea.cantidad = Math.min(cantidad, linea.producto.stock);
    }
  }

  /** Quita una camiseta del carrito. */
  quitar(idProducto: number): void {
    const posicion = this.lineas.findIndex((l) => l.producto.id === idProducto);
    if (posicion != -1) {
      this.lineas.splice(posicion, 1);
    }
  }

  /** Deja el carrito vacío. */
  vaciar(): void {
    this.lineas = [];
  }

  /** Número total de camisetas. */
  getUnidades(): number {
    return this.lineas.reduce((suma, linea) => suma + linea.cantidad, 0);
  }

  /** Precio total del carrito. */
  getTotal(): number {
    const total = this.lineas.reduce(
      (suma, linea) => suma + calcularSubtotal(linea.producto.precio, linea.cantidad),
      0,
    );
    return redondear(total);
  }

  /** true si no hay ninguna camiseta. */
  estaVacio(): boolean {
    return this.lineas.length === 0;
  }
}
