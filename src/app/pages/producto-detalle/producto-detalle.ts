import { Component, OnInit, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Producto } from '../../models/producto';
import { CategoriaProducto } from '../../models/categoria-producto';
import { Valoracion } from '../../models/valoracion';
import { ProductoService } from '../../services/producto.service';
import { CategoriaService } from '../../services/categoria.service';
import { CarritoService } from '../../services/carrito.service';
import { ValoracionService } from '../../services/valoracion.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-producto-detalle',
  imports: [DecimalPipe, FormsModule, RouterLink],
  templateUrl: './producto-detalle.html',
  styleUrl: './producto-detalle.css',
})
export class ProductoDetalle implements OnInit {
  // ActivatedRoute sirve para leer los datos de la URL
  private route = inject(ActivatedRoute);
  private productoService = inject(ProductoService);
  private categoriaService = inject(CategoriaService);
  private carritoService = inject(CarritoService);
  private valoracionService = inject(ValoracionService);
  auth = inject(AuthService);

  producto = signal<Producto | null>(null);
  categorias = signal<CategoriaProducto[]>([]);
  valoraciones = signal<Valoracion[]>([]);
  error = signal('');
  mensaje = signal('');
  errorValoracion = signal('');

  // Datos del formulario de valoración
  puntuacion = 5;
  comentario = '';

  // Se ejecuta al abrir la página
  ngOnInit(): void {
    // Leemos el id de la URL: /producto/5 -> 5
    const id = Number(this.route.snapshot.paramMap.get('id'));

    // Pedimos la camiseta al backend
    this.productoService.getProducto(id).subscribe({
      next: (datos) => this.producto.set(datos),
      error: () => this.error.set('No se ha encontrado la camiseta.'),
    });

    // Pedimos las categorías para poder mostrar sus nombres
    this.categoriaService.getCategorias().subscribe({
      next: (datos) => this.categorias.set(datos),
      error: () => this.categorias.set([]),
    });

    // Las valoraciones solo se pueden ver con la sesión iniciada
    if (this.auth.usuario() != null) {
      this.cargarValoraciones(id);
    }
  }

  // Devuelve los nombres de las categorías del producto: "Liga, Retro"
  nombresCategorias(ids: number[]): string {
    let nombres = '';
    for (let categoria of this.categorias()) {
      if (ids.includes(categoria.id)) {
        if (nombres != '') {
          nombres = nombres + ', ';
        }
        nombres = nombres + categoria.nombre;
      }
    }
    return nombres;
  }

  // Añade la camiseta al carrito y muestra un mensaje
  anadirAlCarrito(producto: Producto): void {
    this.carritoService.anadir(producto);
    this.mensaje.set('¡Camiseta añadida al carrito!');
  }

  // Pide todas las valoraciones y se queda con las de esta camiseta
  cargarValoraciones(idProducto: number) {
    this.valoracionService.getValoraciones().subscribe((datos) => {
      let deEstaCamiseta: Valoracion[] = [];
      for (let v of datos) {
        if (v.idProducto == idProducto) {
          deEstaCamiseta.push(v);
        }
      }
      this.valoraciones.set(deEstaCamiseta);
    });
  }

  valorar(producto: Producto) {
    const usuario = this.auth.usuario();
    if (usuario == null) {
      return;
    }
    if (this.comentario == '') {
      this.errorValoracion.set('Escribe un comentario');
      return;
    }

    const valoracion: Valoracion = {
      idProducto: producto.id,
      idUsuario: usuario.id,
      puntuacion: this.puntuacion,
      comentario: this.comentario,
    };

    this.valoracionService.crearValoracion(valoracion).subscribe({
      next: () => {
        // Limpiamos el formulario y recargamos la lista
        this.comentario = '';
        this.errorValoracion.set('');
        this.cargarValoraciones(producto.id);
      },
      // El backend da error si este usuario ya había valorado esta camiseta
      error: () => {
        this.errorValoracion.set('Ya has valorado esta camiseta');
      },
    });
  }
}
