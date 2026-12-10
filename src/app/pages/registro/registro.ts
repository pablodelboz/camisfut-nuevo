import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';
import { validarEmail } from '../../utils/funciones';

// Página para crear una cuenta nueva
@Component({
  selector: 'app-registro',
  imports: [FormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  private authService = inject(AuthService);
  private router = inject(Router);

  // Datos del formulario (se rellenan con ngModel)
  nombre = '';
  email = '';
  password = '';
  error = signal('');
  cargando = signal(false);

  registrarse() {
    // Validación en el cliente, antes de llamar al backend
    if (this.nombre.trim() == '' || this.email.trim() == '' || this.password == '') {
      this.error.set('Rellena todos los campos');
      return;
    }
    if (!validarEmail(this.email)) {
      this.error.set('El email no tiene un formato válido');
      return;
    }
    if (this.password.length < 4) {
      this.error.set('La contraseña debe tener al menos 4 caracteres');
      return;
    }

    this.error.set('');
    this.cargando.set(true);

    this.authService.registrar(this.nombre, this.email, this.password).subscribe({
      next: () => {
        // Cuando se registra, le mandamos al login
        this.router.navigate(['/login']);
      },
      error: (e: HttpErrorResponse) => {
        // Mostramos el error que devuelve el servidor
        if (typeof e.error === 'string' && e.error != '') {
          this.error.set(e.error);
        } else {
          this.error.set(
            'Error ' + e.status + ': no se ha podido registrar (puede que el email ya exista)',
          );
        }
        this.cargando.set(false);
      },
    });
  }
}
