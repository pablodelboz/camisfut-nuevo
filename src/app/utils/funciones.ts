import { Producto } from '../models/producto';
import { Pedido } from '../models/pedido';


export function redondear(numero: number): number {
  return Math.round(numero * 100) / 100;
}

export function calcularSubtotal(precio: number, cantidad: number): number {
  return redondear(precio * cantidad);
}

export function validarEmail(email: string): boolean {
  const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return patron.test(email);
}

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

export function paginar(productos: Producto[], pagina: number, porPagina: number): Producto[] {
  const inicio = (pagina - 1) * porPagina;
  const fin = inicio + porPagina;
  return productos.slice(inicio, fin);
}

export function calcularTotalPaginas(total: number, porPagina: number): number {
  const paginas = Math.ceil(total / porPagina);
  if (paginas < 1) {
    return 1;
  }
  return paginas;
}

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

export function pedidosPorEstado(pedidos: Pedido[], estado: string): Pedido[] {
  let resultado: Pedido[] = [];
  for (let pedido of pedidos) {
    if (pedido.estado == estado) {
      resultado.push(pedido);
    }
  }
  return resultado;
}

export function siguienteEstado(estado: string): string {
  if (estado == 'pendiente') {
    return 'enviado';
  }
  if (estado == 'enviado') {
    return 'entregado';
  }
  return '';
}
