import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  socialLinks = [
    { icon: 'facebook', url: 'https://facebook.com', label: 'Facebook' },
    { icon: 'instagram', url: 'https://instagram.com', label: 'Instagram' },
    { icon: 'twitter', url: 'https://twitter.com', label: 'Twitter' },
    { icon: 'whatsapp', url: 'https://wa.me/', label: 'WhatsApp' },
  ];
}
