import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactoServicio } from '../contacto-servicio';
import { Subscription } from 'rxjs';

interface Contacto {
  nombre: string;
  email: string;
  contrasena: string;
}

@Component({
  selector: 'app-contactos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contactos.html',
  styleUrl: './contactos.css',
})
export class Contactos implements OnInit, OnDestroy {
  contactos: Contacto[] = [];
  errorMessage: string = '';
  private subscription: Subscription | null = null;

  constructor(private contactoServicio: ContactoServicio) {}

  ngOnInit() {
    this.subscription = this.contactoServicio.getUsers().subscribe({
      next: (data) => {
        this.contactos = data;
        this.errorMessage = '';
      },
      error: (err) => {
        console.error('Error al obtener usuarios:', err);
        this.errorMessage = 'Error al cargar los contactos. Verifica que el servidor esté corriendo.';
      }
    });
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
