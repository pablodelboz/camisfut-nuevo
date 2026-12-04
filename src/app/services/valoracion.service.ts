import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Valoracion } from '../models/valoracion';

// Servicio que pide y guarda las valoraciones en el backend
@Injectable({
  providedIn: 'root',
})
export class ValoracionService {
  private http = inject(HttpClient);

  // Devuelve todas las valoraciones (luego filtramos las de cada camiseta)
  getValoraciones() {
    return this.http.get<Valoracion[]>('/api/valoraciones');
  }

  crearValoracion(valoracion: Valoracion) {
    return this.http.post<Valoracion>('/api/valoraciones', valoracion);
  }
}
