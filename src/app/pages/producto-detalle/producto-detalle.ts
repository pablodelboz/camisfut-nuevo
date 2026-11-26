import { Component, OnInit, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Producto } from '../../models/producto';
import { CategoriaProducto } from '../../models/categoria-producto';
import { ProductoService } from '../../services/producto.service';
import { CategoriaService } from '../../services/categoria.service';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-producto-detalle',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './producto-detalle.html',
  styleUrl: './producto-detalle.css',
})
export class ProductoDetalle implements OnInit {
  private route = inject(ActivatedRoute);
  private productoService = inject(ProductoService);
  private categoriaService = inject(CategoriaService);
  private carritoService = inject(CarritoService);

  producto = signal<Producto | null>(null);
  categorias = signal<CategoriaProducto[]>([]);
  error = signal('');
  mensaje = signal('');

  ngOnInit(): void {
    // Leemos el id de la URL: /producto/5 -> 5
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.productoService.getProducto(id).subscribe({
      next: (datos) => this.producto.set(datos),
      error: () => this.error.set('No se ha encontrado la camiseta.'),
    });

    this.categoriaService.getCategorias().subscribe({
      next: (datos) => this.categorias.set(datos),
      error: () => this.categorias.set([]),
    });
  }

  // Devuelve los nombres de las categorías del producto: "Liga, Retro"
  nombresCategorias(ids: number[]): string {
    return this.categorias()
      .filter((c) => ids.includes(c.id))
      .map((c) => c.nombre)
      .join(', ');
  }

  anadirAlCarrito(producto: Producto): void {
    this.carritoService.anadir(producto);
    this.mensaje.set('¡Camiseta añadida al carrito!');
  }
}
