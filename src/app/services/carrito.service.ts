import { Injectable, signal } from '@angular/core';
import { Producto } from '../models/producto';
import { ItemCarrito } from '../models/item-carrito';
import { Carrito } from '../models/carrito';

// Servicio del carrito. No se guarda en el backend, se guarda en el
// navegador (localStorage) hasta que se hace el pedido.
// La lógica está en la clase Carrito; el servicio la usa y avisa a las vistas.
@Injectable({
  providedIn: 'root',
})
export class CarritoService {
  // Objeto de la clase Carrito con lo que hubiera guardado
  private carrito = new Carrito(this.cargar());

  // Signals que leen las vistas. Se actualizan cada vez que cambia el carrito.
  items = signal<ItemCarrito[]>(this.carrito.getLineas());
  totalUnidades = signal(this.carrito.getUnidades());
  totalPrecio = signal(this.carrito.getTotal());

  anadir(producto: Producto): void {
    this.carrito.anadir(producto);
    this.actualizar();
  }

  cambiarCantidad(idProducto: number, cantidad: number): void {
    this.carrito.cambiarCantidad(idProducto, cantidad);
    this.actualizar();
  }

  quitar(idProducto: number): void {
    this.carrito.quitar(idProducto);
    this.actualizar();
  }

  vaciar(): void {
    this.carrito.vaciar();
    this.actualizar();
  }

  // Actualiza los signals y guarda el carrito en localStorage
  private actualizar(): void {
    this.items.set(this.carrito.getLineas());
    this.totalUnidades.set(this.carrito.getUnidades());
    this.totalPrecio.set(this.carrito.getTotal());
    // En el servidor (SSR) no existe localStorage, por eso lo comprobamos
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('carrito', JSON.stringify(this.carrito.getLineas()));
    }
  }

  // Al arrancar, recupera el carrito guardado
  private cargar(): ItemCarrito[] {
    if (typeof localStorage === 'undefined') return [];
    const guardado = localStorage.getItem('carrito');
    return guardado ? JSON.parse(guardado) : [];
  }
}
