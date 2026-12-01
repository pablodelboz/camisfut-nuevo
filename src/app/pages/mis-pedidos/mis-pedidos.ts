import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PedidoService } from '../../services/pedido.service';
import { AuthService } from '../../services/auth.service';
import { Pedido } from '../../models/pedido';

// Página con los pedidos del usuario que ha iniciado sesión
@Component({
  selector: 'app-mis-pedidos',
  imports: [DatePipe, DecimalPipe, RouterLink],
  templateUrl: './mis-pedidos.html',
  styleUrl: './mis-pedidos.css',
})
export class MisPedidos implements OnInit {
  private pedidoService = inject(PedidoService);
  private auth = inject(AuthService);

  pedidos = signal<Pedido[]>([]);
  error = signal('');

  ngOnInit() {
    const usuario = this.auth.usuario();
    if (usuario == null) {
      return;
    }

    this.pedidoService.getPedidos().subscribe({
      next: (datos) => {
        // Nos quedamos solo con los pedidos de este usuario
        let misPedidos: Pedido[] = [];
        for (let p of datos) {
          if (p.idUsuario == usuario.id) {
            misPedidos.push(p);
          }
        }
        // Los más recientes primero
        this.pedidos.set(misPedidos.reverse());
      },
      error: () => {
        this.error.set('No se han podido cargar los pedidos');
      },
    });
  }

  // Suma las unidades de todas las líneas del pedido
  contarCamisetas(pedido: Pedido): number {
    let total = 0;
    if (pedido.detalles != null) {
      for (let d of pedido.detalles) {
        total += d.cantidad;
      }
    }
    return total;
  }
}
