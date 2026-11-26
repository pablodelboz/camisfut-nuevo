import { Component, OnInit, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Producto } from '../../models/producto';
import { CategoriaProducto } from '../../models/categoria-producto';
import { ProductoService } from '../../services/producto.service';
import { CategoriaService } from '../../services/categoria.service';

@Component({
  selector: 'app-catalogo',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class Catalogo implements OnInit {
  private productoService = inject(ProductoService);
  private categoriaService = inject(CategoriaService);

  productos = signal<Producto[]>([]);
  categorias = signal<CategoriaProducto[]>([]);
  categoriaSeleccionada = signal<number | null>(null);
  cargando = signal(true);
  error = signal('');

  ngOnInit(): void {
    this.categoriaService.getCategorias().subscribe((datos) => this.categorias.set(datos));
    this.verTodos();
  }

  verTodos(): void {
    this.categoriaSeleccionada.set(null);
    this.cargando.set(true);
    this.productoService.getProductos().subscribe({
      next: (datos) => this.mostrar(datos),
      error: () => this.mostrarError(),
    });
  }

  filtrarPorCategoria(id: number): void {
    this.categoriaSeleccionada.set(id);
    this.cargando.set(true);
    this.productoService.getPorCategoria(id).subscribe({
      next: (datos) => this.mostrar(datos),
      error: () => this.mostrarError(),
    });
  }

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

  private mostrar(datos: Producto[]): void {
    this.productos.set(datos);
    this.error.set('');
    this.cargando.set(false);
  }

  private mostrarError(): void {
    this.error.set('No se han podido cargar las camisetas. ¿Está arrancado el backend?');
    this.cargando.set(false);
  }
}
