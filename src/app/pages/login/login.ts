import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';
import { validarEmail } from '../../utils/funciones';

// Página de inicio de sesión
@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);

  // Datos del formulario (se rellenan con ngModel)
  email = '';
  password = '';
  error = signal('');
  cargando = signal(false);

  entrar() {
    // Validación en el cliente
    if (!validarEmail(this.email) || this.password == '') {
      this.error.set('Escribe un email válido y la contraseña');
      return;
    }

    this.error.set('');
    this.cargando.set(true);

    this.authService.login(this.email, this.password).subscribe({
      next: (token) => {
        // 1. Guardamos el token
        this.authService.guardarToken(token);

        // 2. Buscamos los datos del usuario por su email
        this.authService.getUsuarios().subscribe((usuarios) => {
          for (let usuario of usuarios) {
            if (usuario.email == this.email) {
              this.authService.guardarUsuario(usuario);
            }
          }
          // 3. Volvemos al catálogo
          this.router.navigate(['/']);
        });
      },
      error: (e: HttpErrorResponse) => {
        // El backend manda el motivo como texto
        if (typeof e.error === 'string' && e.error != '') {
          this.error.set(e.error);
        } else {
          this.error.set('Email o contraseña incorrectos');
        }
        this.cargando.set(false);
      },
    });
  }
}
