import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto';
import { environment } from '../../environments/environment';

// Servicio que pide las camisetas al backend
@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private http = inject(HttpClient);
  private url = environment.apiUrl + '/productos';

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

  // Camisetas de una categoría
  getPorCategoria(idCategoria: number): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.url}/categoria/${idCategoria}`);
  }

  // Crear, editar y borrar: solo puede hacerlo un admin (el token lo añade el interceptor)
  crearProducto(producto: Producto) {
    return this.http.post<Producto>(this.url, producto);
  }

  editarProducto(id: number, producto: Producto) {
    return this.http.put<Producto>(`${this.url}/${id}`, producto);
  }

  borrarProducto(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }
}
