import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-registro',
  imports: [FormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  private authService = inject(AuthService);
  private router = inject(Router);

  nombre = '';
  email = '';
  password = '';
  error = signal('');

  registrarse() {
    if (this.nombre == '' || this.email == '' || this.password == '') {
      this.error.set('Rellena todos los campos');
      return;
    }

    this.authService.registrar(this.nombre, this.email, this.password).subscribe({
      next: () => {
        // Cuando se registra, le mandamos al login
        this.router.navigate(['/login']);
      },
      error: () => {
        this.error.set('Ese email ya está registrado');
      },
    });
  }
}
