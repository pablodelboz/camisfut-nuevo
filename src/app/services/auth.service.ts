import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Usuario } from '../models/usuario';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);

  usuario = signal<Usuario | null>(null);

  constructor() {
    if (typeof localStorage !== 'undefined') {
      const guardado = localStorage.getItem('usuario');
      if (guardado) {
        this.usuario.set(JSON.parse(guardado));
      }
    }
  }

  login(email: string, password: string) {
    return this.http.post(
      '/api/auth/login',
      { email: email, password: password },
      { responseType: 'text' },
    );
  }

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
