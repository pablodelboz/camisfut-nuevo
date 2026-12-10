import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CategoriaProducto } from '../models/categoria-producto';
import { environment } from '../../environments/environment';

// Servicio que pide las categorías al backend
@Injectable({
  providedIn: 'root',
})
export class CategoriaService {
  private http = inject(HttpClient);

  // Devuelve todas las categorías
  getCategorias(): Observable<CategoriaProducto[]> {
    return this.http.get<CategoriaProducto[]>(environment.apiUrl + '/categorias');
  }
}
