import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Usuario } from '../models/usuario';

// Servicio que se encarga del login, el registro y la sesion del usuario
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);

  // Usuario que ha iniciado sesion (null si no hay nadie)
  usuario = signal<Usuario | null>(null);

  constructor() {
    // Al recargar la pagina recuperamos el usuario guardado (en el servidor no hay localStorage)
    if (typeof localStorage !== 'undefined') {
      const guardado = localStorage.getItem('usuario');
      if (guardado) {
        this.usuario.set(JSON.parse(guardado));
      }
    }
  }

  // El backend devuelve el token como texto, no como JSON
  login(email: string, password: string) {
    return this.http.post(
      '/api/auth/login',
      { email: email, password: password },
      { responseType: 'text' },
    );
  }

  // Se usa despues del login para sacar el id y el nombre del usuario
  getUsuarios() {
    return this.http.get<Usuario[]>('/api/usuarios');
  }

  registrar(nombre: string, email: string, password: string) {
    return this.http.post<Usuario>('/api/usuarios/registrar', {
      nombre: nombre,
      email: email,
      password: password,
    });
  }

  guardarToken(token: string) {
    localStorage.setItem('token', token);
  }

  guardarUsuario(usuario: Usuario) {
    localStorage.setItem('usuario', JSON.stringify(usuario));
    this.usuario.set(usuario);
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    this.usuario.set(null);
  }
}
