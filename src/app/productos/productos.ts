import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  pizzas = [
    {
      title: 'Margherita',
      description: 'Salsa de tomate, mozzarella fresca, albahaca y aceite de oliva virgen extra.',
      image: 'https://images.unsplash.com/photo-1548365328-6f68c3b02b70?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Pepperoni',
      description: 'Mozzarella, pepperoni crujiente y un toque de orégano.',
      image: 'https://images.unsplash.com/photo-1601924928342-ff0e9c2e0e40?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Cuatro Quesos',
      description: 'Mozzarella, gorgonzola, parmesano y queso de cabra sobre base cremosa.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Hawaiana',
      description: 'Jamón, piña jugosa y queso fundido para un sabor dulce y salado.',
      image: 'https://images.unsplash.com/photo-1548365328-6b17f5e06bbd?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Vegetariana',
      description: 'Pimientos, champiñones, cebolla, aceitunas y calabacín con salsa de tomate.',
      image: 'https://images.unsplash.com/photo-1506354666786-959d6d497f1a?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'BBQ Pollo',
      description: 'Pollo a la barbacoa, cebolla morada y mozzarella sobre salsa BBQ.',
      image: 'https://images.unsplash.com/photo-1585238342028-7a7f5bcbc94c?auto=format&fit=crop&w=800&q=80',
    },
  ];
}
