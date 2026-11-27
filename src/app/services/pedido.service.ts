import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Pedido } from '../models/pedido';

@Injectable({
  providedIn: 'root',
})
export class PedidoService {
  private http = inject(HttpClient);

  crearPedido(pedido: Pedido) {
    return this.http.post<Pedido>('/api/pedidos', pedido);
  }
}
