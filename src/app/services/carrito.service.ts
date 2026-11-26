import { Injectable, computed, signal } from '@angular/core';
import { Producto } from '../models/producto';
import { ItemCarrito } from '../models/item-carrito';

@Injectable({
  providedIn: 'root',
})
export class CarritoService {
  items = signal<ItemCarrito[]>(this.cargar());

  // computed: se recalcula solo cada vez que cambian los items
  totalUnidades = computed(() => this.items().reduce((suma, item) => suma + item.cantidad, 0));
  totalPrecio = computed(() =>
    this.items().reduce((suma, item) => suma + item.producto.precio * item.cantidad, 0),
  );

  anadir(producto: Producto): void {
    const existente = this.items().find((item) => item.producto.id === producto.id);

    if (existente) {
      this.cambiarCantidad(producto.id, existente.cantidad + 1);
    } else {
      this.guardar([...this.items(), { producto, cantidad: 1 }]);
    }
  }

  cambiarCantidad(idProducto: number, cantidad: number): void {
    if (cantidad <= 0) {
      this.quitar(idProducto);
      return;
    }
    const nuevos = this.items().map((item) => {
      if (item.producto.id === idProducto) {
        // No dejamos pasar del stock disponible
        return { ...item, cantidad: Math.min(cantidad, item.producto.stock) };
      }
      return item;
    });
    this.guardar(nuevos);
  }

  quitar(idProducto: number): void {
    this.guardar(this.items().filter((item) => item.producto.id !== idProducto));
  }

  vaciar(): void {
    this.guardar([]);
  }

  // Guarda en la señal y en localStorage
  private guardar(items: ItemCarrito[]): void {
    this.items.set(items);
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('carrito', JSON.stringify(items));
    }
  }

  // Al arrancar, recupera el carrito guardado
  private cargar(): ItemCarrito[] {
    if (typeof localStorage === 'undefined') return [];
    const guardado = localStorage.getItem('carrito');
    return guardado ? JSON.parse(guardado) : [];
  }
}
