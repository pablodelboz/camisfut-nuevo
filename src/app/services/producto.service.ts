import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto';

// Servicio que pide las camisetas al backend
@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private http = inject(HttpClient);
  private url = '/api/productos';

  // Todas las camisetas
  getProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.url);
  }

  // Una camiseta por su id
  getProducto(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.url}/${id}`);
  }

  // Camisetas cuyo nombre contiene el texto buscado
  buscar(nombre: string): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.url}/buscar`, { params: { nombre } });
  }

  // Camisetas de una categoria
  getPorCategoria(idCategoria: number): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.url}/categoria/${idCategoria}`);
  }
}
