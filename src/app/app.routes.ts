import { Routes } from '@angular/router';
import { Catalogo } from './pages/catalogo/catalogo';
import { ProductoDetalle } from './pages/producto-detalle/producto-detalle';
import { Carrito } from './pages/carrito/carrito';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { MisPedidos } from './pages/mis-pedidos/mis-pedidos';
import { Admin } from './pages/admin/admin';
import { authGuard, adminGuard } from './guards/auth.guard';
import { AdminPedidos } from './pages/admin-pedidos/admin-pedidos';

// Rutas de la aplicación: qué página se muestra según la URL
export const routes: Routes = [
  { path: '', component: Catalogo },
  { path: 'producto/:id', component: ProductoDetalle },
  { path: 'carrito', component: Carrito },
  { path: 'login', component: Login },
  { path: 'registro', component: Registro },
  // Solo se puede entrar con la sesión iniciada
  { path: 'mis-pedidos', component: MisPedidos, canActivate: [authGuard] },
  // Solo pueden entrar los administradores
  { path: 'admin', component: Admin, canActivate: [adminGuard] },
  // Si la URL no existe, volvemos al inicio
  { path: '**', redirectTo: '' },
  // Tablero de pedidos, solo para administradores
  { path: 'admin/pedidos', component: AdminPedidos, canActivate: [adminGuard] },
];
