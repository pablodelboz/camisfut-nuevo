import { Producto } from '../models/producto';
import { Pedido } from '../models/pedido';

/**
 * Redondea un número a 2 decimales (para precios).
 * @param numero Número a redondear.
 * @returns El número redondeado a 2 decimales.
 */
export function redondear(numero: number): number {
  return Math.round(numero * 100) / 100;
}

/**
 * Calcula el subtotal de una línea (precio x cantidad).
 * @param precio Precio de una unidad.
 * @param cantidad Número de unidades.
 * @returns El subtotal redondeado a 2 decimales.
 */
export function calcularSubtotal(precio: number, cantidad: number): number {
  return redondear(precio * cantidad);
}

/**
 * Comprueba si un email tiene un formato válido (algo@algo.algo).
 * @param email Email a comprobar.
 * @returns true si el formato es correcto.
 */
export function validarEmail(email: string): boolean {
  const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return patron.test(email.trim());
}

/**
 * Ordena una lista de camisetas. No modifica la lista original, devuelve una copia.
 * @param productos Lista de camisetas.
 * @param criterio 'precio-asc', 'precio-desc' o 'nombre'. Cualquier otro valor deja el orden original.
 * @returns Una copia de la lista ordenada.
 */
export function ordenarProductos(productos: Producto[], criterio: string): Producto[] {
  const copia = [...productos];
  if (criterio == 'precio-asc') {
    copia.sort((a, b) => a.precio - b.precio);
  } else if (criterio == 'precio-desc') {
    copia.sort((a, b) => b.precio - a.precio);
  } else if (criterio == 'nombre') {
    copia.sort((a, b) => a.nombre.localeCompare(b.nombre));
  }
  return copia;
}

/**
 * Devuelve solo las camisetas de una página.
 * @param productos Lista completa.
 * @param pagina Número de página (empieza en 1).
 * @param porPagina Cuántas camisetas hay en cada página.
 * @returns Las camisetas de esa página.
 */
export function paginar(productos: Producto[], pagina: number, porPagina: number): Producto[] {
  const inicio = (pagina - 1) * porPagina;
  return productos.slice(inicio, inicio + porPagina);
}

/**
 * Calcula cuántas páginas hacen falta para mostrar todos los elementos.
 * @param total Número de elementos.
 * @param porPagina Elementos por página.
 * @returns Número de páginas (como mínimo 1).
 */
export function calcularTotalPaginas(total: number, porPagina: number): number {
  return Math.max(1, Math.ceil(total / porPagina));
}

/**
 * Suma las unidades de todas las líneas de un pedido.
 * @param pedido Pedido del que contar las camisetas.
 * @returns Número total de camisetas.
 */
export function contarUnidades(pedido: Pedido): number {
  if (pedido.detalles == null) {
    return 0;
  }
  return pedido.detalles.reduce((suma, detalle) => suma + detalle.cantidad, 0);
}

/**
 * Agrupa los pedidos según su estado.
 * @param pedidos Lista de pedidos.
 * @returns Un objeto con una lista de pedidos por cada estado.
 */
export function agruparPorEstado(pedidos: Pedido[]): Record<string, Pedido[]> {
  const grupos: Record<string, Pedido[]> = {
    pendiente: [],
    enviado: [],
    entregado: [],
    cancelado: [],
  };
  for (const pedido of pedidos) {
    const estado = pedido.estado ?? 'pendiente';
    if (grupos[estado] == undefined) {
      grupos[estado] = [];
    }
    grupos[estado].push(pedido);
  }
  return grupos;
}

/**
 * Devuelve el siguiente estado por el que pasa un pedido.
 * pendiente -> enviado -> entregado
 * @param estado Estado actual.
 * @returns El siguiente estado, o null si ya está terminado.
 */
export function siguienteEstado(estado: string): string | null {
  if (estado == 'pendiente') {
    return 'enviado';
  }
  if (estado == 'enviado') {
    return 'entregado';
  }
  return null;
}
