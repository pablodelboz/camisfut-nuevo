import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Pedido } from '../models/pedido';

// Servicio que manda los pedidos al backend
@Injectable({
  providedIn: 'root',
})
export class PedidoService {
  private http = inject(HttpClient);

  // Guarda un pedido nuevo (necesita el token, lo añade el interceptor)
  crearPedido(pedido: Pedido) {
    return this.http.post<Pedido>('/api/pedidos', pedido);
  }
}
