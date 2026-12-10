import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Pedido } from '../models/pedido';
import { environment } from '../../environments/environment';

// Servicio que manda y pide los pedidos al backend
@Injectable({
  providedIn: 'root',
})
export class PedidoService {
  private http = inject(HttpClient);
  private url = environment.apiUrl + '/pedidos';

  // Guarda un pedido nuevo (necesita el token, lo añade el interceptor)
  crearPedido(pedido: Pedido) {
    return this.http.post<Pedido>(this.url, pedido);
  }

  // Devuelve todos los pedidos (luego filtramos los del usuario)
  getPedidos() {
    return this.http.get<Pedido[]>(this.url);
  }

  // Cambia el estado de un pedido. Solo mandamos el estado: el backend
  // actualiza únicamente los campos que le llegan.
  cambiarEstado(id: number, estado: string) {
    return this.http.put<Pedido>(this.url + '/' + id, { estado: estado });
  }
}
