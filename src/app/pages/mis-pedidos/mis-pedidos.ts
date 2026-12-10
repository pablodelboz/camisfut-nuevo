import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PedidoService } from '../../services/pedido.service';
import { AuthService } from '../../services/auth.service';
import { Pedido } from '../../models/pedido';
import { contarUnidades } from '../../utils/funciones';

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
  cargando = signal(true);
  error = signal('');

  ngOnInit() {
    const sesion = this.auth.sesion();
    if (sesion == null) {
      return;
    }

    this.pedidoService.getPedidos().subscribe({
      next: (datos) => {
        // Nos quedamos con los pedidos de este usuario y los ordenamos (más nuevos primero)
        const misPedidos = datos
          .filter((p) => p.idUsuario == sesion.getId())
          .sort((a, b) => (b.id ?? 0) - (a.id ?? 0));
        this.pedidos.set(misPedidos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se han podido cargar los pedidos');
        this.cargando.set(false);
      },
    });
  }

  // Usa la función propia de utils
  contarCamisetas(pedido: Pedido): number {
    return contarUnidades(pedido);
  }
}
