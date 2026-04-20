import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
  { path: 'inicio', loadComponent: () => import('./inicio/inicio').then(m => m.Inicio) },
  { path: 'hello-world', loadComponent: () => import('./hello-world/hello-world').then(m => m.HelloWorld) },
  { path: 'about', loadComponent: () => import('./about/about').then(m => m.About) },
  { path: 'productos', loadComponent: () => import('./productos/productos').then(m => m.Productos) },
  { path: 'carrusel', loadComponent: () => import('./carrusel/carrusel').then(m => m.Carrusel) },
  { path: 'contactos', loadComponent: () => import('./contactos/contactos').then(m => m.Contactos) },
];
