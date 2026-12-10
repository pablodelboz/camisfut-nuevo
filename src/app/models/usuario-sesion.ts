import { Usuario } from './usuario';

/**
 * Clase base para el usuario que ha iniciado sesión.
 * Es abstracta: no se crea directamente, se crea un Cliente o un Administrador.
 */
export abstract class UsuarioSesion {
  protected datos: Usuario;

  constructor(datos: Usuario) {
    this.datos = datos;
  }

  getId(): number {
    return this.datos.id;
  }

  getNombre(): string {
    return this.datos.nombre;
  }

  getEmail(): string {
    return this.datos.email;
  }

  /** Cada tipo de usuario dice si puede administrar la tienda (polimorfismo). */
  abstract puedeAdministrar(): boolean;

  /** Cada tipo de usuario devuelve su rol en texto (polimorfismo). */
  abstract getRolTexto(): string;

  /** Saludo para la barra de navegación. Usa getRolTexto(), que cambia según la clase. */
  getSaludo(): string {
    return 'Hola, ' + this.getNombre() + ' (' + this.getRolTexto() + ')';
  }
}

/** Cliente: puede comprar, pero no administrar. */
export class Cliente extends UsuarioSesion {
  override puedeAdministrar(): boolean {
    return false;
  }

  override getRolTexto(): string {
    return 'cliente';
  }
}

/** Administrador: además de comprar, gestiona camisetas y pedidos. */
export class Administrador extends UsuarioSesion {
  override puedeAdministrar(): boolean {
    return true;
  }

  override getRolTexto(): string {
    return 'administrador';
  }
}

/**
 * Crea el objeto adecuado según el rol que devuelve el backend.
 * @param datos Usuario tal y como llega de la API.
 * @returns Un Administrador si el rol es "admin", si no un Cliente.
 */
export function crearUsuarioSesion(datos: Usuario): UsuarioSesion {
  if (datos.rol == 'admin') {
    return new Administrador(datos);
  }
  return new Cliente(datos);
}
