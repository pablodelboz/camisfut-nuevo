import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Usuario } from '../models/usuario';
import { UsuarioSesion, crearUsuarioSesion } from '../models/usuario-sesion';
import { environment } from '../../environments/environment';

// Servicio que se encarga del login, el registro y la sesión del usuario
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);

  // Usuario que ha iniciado sesión (null si no hay nadie)
  usuario = signal<Usuario | null>(null);

  // Devuelve el usuario como objeto de la clase Cliente o Administrador
  sesion(): UsuarioSesion | null {
    const datos = this.usuario();
    if (datos == null) {
      return null;
    }
    return crearUsuarioSesion(datos);
  }

  // true si el usuario conectado es administrador
  esAdmin(): boolean {
    const sesion = this.sesion();
    if (sesion == null) {
      return false;
    }
    return sesion.puedeAdministrar();
  }

  constructor() {
    // Al recargar la página recuperamos el usuario guardado (en el servidor no hay localStorage)
    if (typeof localStorage !== 'undefined') {
      const guardado = localStorage.getItem('usuario');
      if (guardado != null) {
        this.usuario.set(JSON.parse(guardado));
      }
    }
  }

  // El backend devuelve el token como texto, no como JSON
  login(email: string, password: string) {
    return this.http.post(
      environment.apiUrl + '/auth/login',
      { email: email, password: password },
      { responseType: 'text' },
    );
  }

  // Se usa después del login para sacar el id y el nombre del usuario
  getUsuarios() {
    return this.http.get<Usuario[]>(environment.apiUrl + '/usuarios');
  }

  registrar(nombre: string, email: string, password: string) {
    return this.http.post<Usuario>(environment.apiUrl + '/usuarios/registrar', {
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
