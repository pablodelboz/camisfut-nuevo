import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CategoriaProducto } from '../models/categoria-producto';

@Injectable({
  providedIn: 'root',
})
export class CategoriaService {
  private http = inject(HttpClient);

  getCategorias(): Observable<CategoriaProducto[]> {
    return this.http.get<CategoriaProducto[]>('/api/categorias');
  }
}
