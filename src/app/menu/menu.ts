import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface MenuItem {
  label: string;
  route: string;
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Menu {
  menuItems: MenuItem[] = [
    { label: 'Inicio', route: '/inicio' },
    { label: 'Acerca de', route: '/about' },
    { label: 'Productos', route: '/productos' },
    { label: 'Contactos', route: '/contactos' },
  ];
}
