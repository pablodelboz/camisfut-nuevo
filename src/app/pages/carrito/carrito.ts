import { Component, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CarritoService } from '../../services/carrito.service';
import { AuthService } from '../../services/auth.service';
import { PedidoService } from '../../services/pedido.service';
import { Pedido } from '../../models/pedido';
import { DetallePedido } from '../../models/detalle-pedido';

@Component({
  selector: 'app-carrito',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito {
  carrito = inject(CarritoService);
  auth = inject(AuthService);
  private pedidoService = inject(PedidoService);
  private router = inject(Router);

  mensaje = signal('');
  error = signal('');

  finalizarPedido() {
    const usuario = this.auth.usuario();

    if (usuario == null) {
      this.router.navigate(['/login']);
      return;
    }

    let detalles: DetallePedido[] = [];
    for (let item of this.carrito.items()) {
      detalles.push({
        idProducto: item.producto.id,
        cantidad: item.cantidad,
        subtotal: item.producto.precio * item.cantidad,
      });
    }

    const pedido: Pedido = {
      idUsuario: usuario.id,
      total: this.carrito.totalPrecio(),
      estado: 'pendiente',
      detalles: detalles,
    };

    this.pedidoService.crearPedido(pedido).subscribe({
      next: () => {
        this.carrito.vaciar();
        this.mensaje.set('¡Pedido realizado correctamente!');
      },
      error: () => {
        this.error.set('No se ha podido hacer el pedido');
      },
    });
  }
}
