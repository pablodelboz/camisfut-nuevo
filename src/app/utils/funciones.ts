import { Producto } from '../models/producto';
import { Pedido } from '../models/pedido';

/**
 * Redondea un número a 2 decimales.
 * @param numero Número a redondear.
 * @returns El número redondeado.
 */
export function redondear(numero: number): number {
  return Math.round(numero * 100) / 100;
}

/**
 * Calcula precio x cantidad.
 * @param precio Precio de una camiseta.
 * @param cantidad Número de camisetas.
 * @returns El subtotal.
 */
export function calcularSubtotal(precio: number, cantidad: number): number {
  return redondear(precio * cantidad);
}

/**
 * Comprueba si el email tiene un formato válido.
 * @param email Email a comprobar.
 * @returns true si es válido.
 */
export function validarEmail(email: string): boolean {
  const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return patron.test(email);
}

/**
 * Ordena las camisetas por precio o por nombre.
 * @param productos Lista de camisetas.
 * @param criterio 'precio-asc', 'precio-desc' o 'nombre'.
 * @returns La lista ordenada.
 */
export function ordenarProductos(productos: Producto[], criterio: string): Producto[] {
  // Copiamos la lista para no cambiar la original
  let copia: Producto[] = [];
  for (let p of productos) {
    copia.push(p);
  }

  if (criterio == 'precio-asc') {
    copia.sort((a, b) => a.precio - b.precio);
  }
  if (criterio == 'precio-desc') {
    copia.sort((a, b) => b.precio - a.precio);
  }
  if (criterio == 'nombre') {
    copia.sort((a, b) => a.nombre.localeCompare(b.nombre));
  }
  return copia;
}

/**
 * Devuelve las camisetas de una página.
 * @param productos Lista completa.
 * @param pagina Número de página.
 * @param porPagina Camisetas por página.
 * @returns Las camisetas de esa página.
 */
export function paginar(productos: Producto[], pagina: number, porPagina: number): Producto[] {
  const inicio = (pagina - 1) * porPagina;
  const fin = inicio + porPagina;
  return productos.slice(inicio, fin);
}

/**
 * Calcula cuántas páginas hay.
 * @param total Número de camisetas.
 * @param porPagina Camisetas por página.
 * @returns Número de páginas.
 */
export function calcularTotalPaginas(total: number, porPagina: number): number {
  const paginas = Math.ceil(total / porPagina);
  if (paginas < 1) {
    return 1;
  }
  return paginas;
}

/**
 * Cuenta las camisetas de un pedido.
 * @param pedido Pedido a contar.
 * @returns Número de camisetas.
 */
export function contarUnidades(pedido: Pedido): number {
  let total = 0;
  if (pedido.detalles == null) {
    return total;
  }
  for (let detalle of pedido.detalles) {
    total = total + detalle.cantidad;
  }
  return total;
}

/**
 * Devuelve los pedidos que tienen un estado.
 * @param pedidos Lista de pedidos.
 * @param estado Estado a buscar.
 * @returns Los pedidos con ese estado.
 */
export function pedidosPorEstado(pedidos: Pedido[], estado: string): Pedido[] {
  let resultado: Pedido[] = [];
  for (let pedido of pedidos) {
    if (pedido.estado == estado) {
      resultado.push(pedido);
    }
  }
  return resultado;
}

/**
 * Devuelve el siguiente estado de un pedido.
 * @param estado Estado actual.
 * @returns El siguiente estado, o '' si no hay.
 */
export function siguienteEstado(estado: string): string {
  if (estado == 'pendiente') {
    return 'enviado';
  }
  if (estado == 'enviado') {
    return 'entregado';
  }
  return '';
}
