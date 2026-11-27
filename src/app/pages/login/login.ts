import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  error = signal('');

  entrar() {
    this.authService.login(this.email, this.password).subscribe({
      next: (token) => {
        // 1. Guardamos el token
        this.authService.guardarToken(token);

        // 2. Buscamos los datos del usuario por su email
        this.authService.getUsuarios().subscribe((usuarios) => {
          for (let u of usuarios) {
            if (u.email == this.email) {
              this.authService.guardarUsuario(u);
            }
          }
          this.router.navigate(['/']);
        });
      },
      error: () => {
        this.error.set('Email o contraseña incorrectos');
      },
    });
  }
}
