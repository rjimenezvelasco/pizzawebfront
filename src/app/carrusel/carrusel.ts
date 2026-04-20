import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-carrusel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carrusel.html',
  styleUrl: './carrusel.css',
})
export class Carrusel implements OnInit, OnDestroy {
  images = [
    { src: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200', alt: 'Pizza Margherita' },
    { src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=1200', alt: 'Pizza Pepperoni' },
    { src: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1200', alt: 'Pizza Hawaiana' },
    { src: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=1200', alt: 'Pizza Vegetariana' }
  ];

  currentIndex = 0;
  private autoSlideSubscription: Subscription | undefined;

  ngOnInit() {
    this.startAutoSlide();
  }

  ngOnDestroy() {
    this.stopAutoSlide();
  }

  trackByFn(index: number, item: any): any {
    return index;
  }

  prevSlide() {
    this.currentIndex = this.currentIndex > 0 ? this.currentIndex - 1 : this.images.length - 1;
  }

  nextSlide() {
    this.currentIndex = this.currentIndex < this.images.length - 1 ? this.currentIndex + 1 : 0;
  }

  private startAutoSlide() {
    this.autoSlideSubscription = interval(2000).subscribe(() => {
      this.nextSlide();
    });
  }

  private stopAutoSlide() {
    if (this.autoSlideSubscription) {
      this.autoSlideSubscription.unsubscribe();
    }
  }
}
