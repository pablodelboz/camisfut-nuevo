import { Component, input, output } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Producto } from '../../models/producto';

// Tarjeta reutilizable para mostrar una camiseta.
// Recibe la camiseta con input() y avisa al padre con output() cuando se pulsa "Añadir".
@Component({
  selector: 'app-tarjeta-producto',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './tarjeta-producto.html',
  styleUrl: './tarjeta-producto.css',
})
export class TarjetaProducto {
  // Dato que le pasa el componente padre: <app-tarjeta-producto [producto]="...">
  producto = input.required<Producto>();

  // Evento que escucha el padre: <app-tarjeta-producto (anadir)="...">
  anadir = output<Producto>();

  pulsarAnadir() {
    this.anadir.emit(this.producto());
  }
}
