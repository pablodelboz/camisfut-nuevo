import { Component, OnInit, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Producto } from '../../models/producto';
import { CategoriaProducto } from '../../models/categoria-producto';
import { ProductoService } from '../../services/producto.service';
import { CategoriaService } from '../../services/categoria.service';

// Página del administrador para crear, editar y borrar camisetas
@Component({
  selector: 'app-admin',
  imports: [DecimalPipe, FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements OnInit {
  private productoService = inject(ProductoService);
  private categoriaService = inject(CategoriaService);

  productos = signal<Producto[]>([]);
  categorias = signal<CategoriaProducto[]>([]);
  error = signal('');

  // Datos del formulario
  nombre = '';
  precio = 0;
  stock = 50;
  imagen = '';
  idCategoria = 1;

  // Si estamos editando guarda el id de la camiseta, si estamos creando es null
  idEditando = signal<number | null>(null);

  ngOnInit() {
    this.cargarProductos();
    this.categoriaService.getCategorias().subscribe((datos) => this.categorias.set(datos));
  }

  cargarProductos() {
    this.productoService.getProductos().subscribe((datos) => this.productos.set(datos));
  }

  // Rellena el formulario con los datos de la camiseta que vamos a editar
  editar(producto: Producto) {
    this.idEditando.set(producto.id);
    this.nombre = producto.nombre;
    this.precio = producto.precio;
    this.stock = producto.stock;
    this.imagen = producto.imagen_url;
    this.idCategoria = producto.categoriasIds[0];
  }

  // Vacía el formulario
  limpiar() {
    this.idEditando.set(null);
    this.nombre = '';
    this.precio = 0;
    this.stock = 50;
    this.imagen = '';
    this.idCategoria = 1;
    this.error.set('');
  }

  guardar() {
    if (this.nombre == '' || this.precio <= 0) {
      this.error.set('Pon un nombre y un precio');
      return;
    }

    const producto: Producto = {
      id: 0,
      nombre: this.nombre,
      precio: this.precio,
      stock: this.stock,
      imagen_url: this.imagen,
      categoriasIds: [this.idCategoria],
    };

    const id = this.idEditando();

    if (id == null) {
      // Crear una camiseta nueva
      this.productoService.crearProducto(producto).subscribe({
        next: () => {
          this.limpiar();
          this.cargarProductos();
        },
        error: () => this.error.set('No se ha podido crear la camiseta'),
      });
    } else {
      // Editar una que ya existe
      this.productoService.editarProducto(id, producto).subscribe({
        next: () => {
          this.limpiar();
          this.cargarProductos();
        },
        error: () => this.error.set('No se ha podido editar la camiseta'),
      });
    }
  }

  borrar(producto: Producto) {
    if (!confirm('¿Seguro que quieres borrar ' + producto.nombre + '?')) {
      return;
    }
    this.productoService.borrarProducto(producto.id).subscribe({
      next: () => this.cargarProductos(),
      error: () => this.error.set('No se ha podido borrar la camiseta'),
    });
  }
}
