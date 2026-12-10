import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { Subscription, timer } from 'rxjs';
import { Pedido } from '../../models/pedido';
import { PedidoService } from '../../services/pedido.service';
import { agruparPorEstado, contarUnidades, siguienteEstado } from '../../utils/funciones';

// Tablero de pedidos para el administrador
// Se actualiza solo cada 10 segundos y permite cambiar el estado de los pedidos
@Component({
  selector: 'app-admin-pedidos',
  imports: [DatePipe, DecimalPipe],
  templateUrl: './admin-pedidos.html',
  styleUrl: './admin-pedidos.css',
})
export class AdminPedidos implements OnInit, OnDestroy {
  private pedidoService = inject(PedidoService);

  // Los estados en el orden en que se muestran las columnas
  estados = ['pendiente', 'enviado', 'entregado', 'cancelado'];

  // Pedidos agrupados por estado: { pendiente: [...], enviado: [...], ... }
  grupos = signal<Record<string, Pedido[]>>({});
  cargando = signal(true);
  error = signal('');
  mensaje = signal('');
  ultimaActualizacion = signal<Date | null>(null);

  // Guardamos la suscripción del temporizador para pararlo al salir de la página
  private temporizador: Subscription | null = null;

  ngOnInit() {
    // En el servidor (SSR) no arrancamos el temporizador, solo en el navegador
    if (typeof window === 'undefined') {
      return;
    }
    // timer(0, 10000): carga ahora mismo y después cada 10 segundos
    this.temporizador = timer(0, 10000).subscribe(() => this.cargarPedidos());
  }

  // Al salir de la página paramos el temporizador
  ngOnDestroy() {
    this.temporizador?.unsubscribe();
  }

  cargarPedidos() {
    this.pedidoService.getPedidos().subscribe({
      next: (datos) => {
        // Los más nuevos primero
        const ordenados = [...datos].sort((a, b) => (b.id ?? 0) - (a.id ?? 0));
        this.grupos.set(agruparPorEstado(ordenados));
        this.ultimaActualizacion.set(new Date());
        this.error.set('');
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se han podido cargar los pedidos');
        this.cargando.set(false);
      },
    });
  }

  // Pedidos de una columna
  pedidosDe(estado: string): Pedido[] {
    return this.grupos()[estado] ?? [];
  }

  unidades(pedido: Pedido): number {
    return contarUnidades(pedido);
  }

  // Siguiente estado del pedido
  siguiente(pedido: Pedido): string | null {
    return siguienteEstado(pedido.estado ?? 'pendiente');
  }

  // Pasa el pedido al siguiente estado: pendiente -> enviado -> entregado
  avanzar(pedido: Pedido) {
    const nuevoEstado = this.siguiente(pedido);
    if (nuevoEstado == null || pedido.id == undefined) {
      return;
    }
    this.cambiarEstado(pedido.id, nuevoEstado);
  }

  cancelar(pedido: Pedido) {
    if (pedido.id == undefined) {
      return;
    }
    this.cambiarEstado(pedido.id, 'cancelado');
  }

  private cambiarEstado(id: number, estado: string) {
    this.pedidoService.cambiarEstado(id, estado).subscribe({
      next: () => {
        this.mensaje.set('Pedido #' + id + ' cambiado a ' + estado);
        this.cargarPedidos();
      },
      error: () => this.error.set('No se ha podido cambiar el estado del pedido'),
    });
  }
}
