import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Valoracion } from '../models/valoracion';
import { environment } from '../../environments/environment';

// Servicio que pide y guarda las valoraciones en el backend
@Injectable({
  providedIn: 'root',
})
export class ValoracionService {
  private http = inject(HttpClient);
  private url = environment.apiUrl + '/valoraciones';

  // Devuelve todas las valoraciones (luego filtramos las de cada camiseta)
  getValoraciones() {
    return this.http.get<Valoracion[]>(this.url);
  }

  crearValoracion(valoracion: Valoracion) {
    return this.http.post<Valoracion>(this.url, valoracion);
  }
}
