import { Component } from '@angular/core';
import { Carrusel } from '../carrusel/carrusel';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [Carrusel],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {}
