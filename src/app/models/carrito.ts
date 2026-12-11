import { ItemCarrito } from './item-carrito';
import { Producto } from './producto';
import { calcularSubtotal, redondear } from '../utils/funciones';


export class Carrito {
  private lineas: ItemCarrito[];

  constructor(lineas: ItemCarrito[]) {
    this.lineas = lineas;
  }

  //Devuelve las líneas del carrito
  getLineas(): ItemCarrito[] {
    let copia: ItemCarrito[] = [];
    for (let linea of this.lineas) {
      copia.push(linea);
    }
    return copia;
  }

  //Busca la línea de una camiseta
  buscarLinea(idProducto: number): ItemCarrito | null {
    for (let linea of this.lineas) {
      if (linea.producto.id == idProducto) {
        return linea;
      }
    }
    return null;
  }

  // Añade una camiseta o suma otra
  anadir(producto: Producto): void {
    const linea = this.buscarLinea(producto.id);
    if (linea != null) {
      this.cambiarCantidad(producto.id, linea.cantidad + 1);
    } else if (producto.stock > 0) {
      this.lineas.push({ producto: producto, cantidad: 1 });
    }
  }

  // Cambia la cantidad de una camiseta
  cambiarCantidad(idProducto: number, cantidad: number): void {
    if (cantidad <= 0) {
      this.quitar(idProducto);
      return;
    }
    const linea = this.buscarLinea(idProducto);
    if (linea == null) {
      return;
    }
    if (cantidad > linea.producto.stock) {
      cantidad = linea.producto.stock;
    }
    linea.cantidad = cantidad;
  }

  //Quita una camiseta del carrito
  quitar(idProducto: number): void {
    let nuevas: ItemCarrito[] = [];
    for (let linea of this.lineas) {
      if (linea.producto.id != idProducto) {
        nuevas.push(linea);
      }
    }
    this.lineas = nuevas;
  }

  // Deja el carrito vacio
  vaciar(): void {
    this.lineas = [];
  }

  // Número total de camisetas
  getUnidades(): number {
    let total = 0;
    for (let linea of this.lineas) {
      total = total + linea.cantidad;
    }
    return total;
  }

  // Precio total del carrito
  getTotal(): number {
    let total = 0;
    for (let linea of this.lineas) {
      total = total + calcularSubtotal(linea.producto.precio, linea.cantidad);
    }
    return redondear(total);
  }

  // true si el carrito no tiene camisetas
  estaVacio(): boolean {
    return this.lineas.length == 0;
  }
}
