import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Producto } from '../../models/producto';
import { CategoriaProducto } from '../../models/categoria-producto';
import { ProductoService } from '../../services/producto.service';
import { CategoriaService } from '../../services/categoria.service';
import { CarritoService } from '../../services/carrito.service';
import { TarjetaProducto } from '../../components/tarjeta-producto/tarjeta-producto';
import { calcularTotalPaginas, ordenarProductos, paginar } from '../../utils/funciones';

// Página principal: lista de camisetas con buscador, filtro por categorías,
// ordenación y paginación
@Component({
  selector: 'app-catalogo',
  imports: [TarjetaProducto],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class Catalogo implements OnInit {
  private productoService = inject(ProductoService);
  private categoriaService = inject(CategoriaService);
  private carritoService = inject(CarritoService);

  productos = signal<Producto[]>([]);
  categorias = signal<CategoriaProducto[]>([]);
  categoriaSeleccionada = signal<number | null>(null);
  cargando = signal(true);
  error = signal('');
  mensaje = signal('');

  // Ordenación y paginación (se hacen en el cliente porque el backend no tiene paginación)
  orden = signal('');
  pagina = signal(1);
  porPagina = 12;

  // computed: se recalculan solos cuando cambian los productos, el orden o la página
  productosOrdenados = computed(() => ordenarProductos(this.productos(), this.orden()));
  productosPagina = computed(() =>
    paginar(this.productosOrdenados(), this.pagina(), this.porPagina),
  );
  totalPaginas = computed(() => calcularTotalPaginas(this.productos().length, this.porPagina));

  // Se ejecuta al abrir la página
  ngOnInit(): void {
    this.categoriaService.getCategorias().subscribe({
      next: (datos) => this.categorias.set(datos),
      error: () => this.categorias.set([]),
    });
    this.verTodos();
  }

  // Muestra todas las camisetas
  verTodos(): void {
    this.categoriaSeleccionada.set(null);
    this.cargando.set(true);
    this.productoService.getProductos().subscribe({
      next: (datos) => this.mostrar(datos),
      error: () => this.mostrarError(),
    });
  }

  // Muestra solo las camisetas de una categoría
  filtrarPorCategoria(id: number): void {
    this.categoriaSeleccionada.set(id);
    this.cargando.set(true);
    this.productoService.getPorCategoria(id).subscribe({
      next: (datos) => this.mostrar(datos),
      error: () => this.mostrarError(),
    });
  }

  // Busca camisetas por nombre (el texto viaja como parámetro de la URL: ?nombre=...)
  buscar(texto: string): void {
    if (texto.trim() === '') {
      this.verTodos();
      return;
    }
    this.categoriaSeleccionada.set(null);
    this.cargando.set(true);
    this.productoService.buscar(texto.trim()).subscribe({
      next: (datos) => this.mostrar(datos),
      error: () => this.mostrarError(),
    });
  }

  cambiarOrden(criterio: string): void {
    this.orden.set(criterio);
    this.pagina.set(1);
  }

  paginaAnterior(): void {
    if (this.pagina() > 1) {
      this.pagina.set(this.pagina() - 1);
    }
  }

  paginaSiguiente(): void {
    if (this.pagina() < this.totalPaginas()) {
      this.pagina.set(this.pagina() + 1);
    }
  }

  // Lo llama la tarjeta con su output() "anadir"
  anadirAlCarrito(producto: Producto): void {
    this.carritoService.anadir(producto);
    this.mensaje.set(producto.nombre + ' añadida al carrito');
  }

  // Guarda las camisetas que han llegado del backend
  private mostrar(datos: Producto[]): void {
    this.productos.set(datos);
    this.pagina.set(1);
    this.error.set('');
    this.cargando.set(false);
  }

  // Si falla la petición (por ejemplo, el backend está apagado)
  private mostrarError(): void {
    this.error.set('No se han podido cargar las camisetas. ¿Está arrancado el backend?');
    this.cargando.set(false);
  }
}
