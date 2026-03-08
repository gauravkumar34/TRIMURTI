import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  socialLinks = [
    { icon: 'fab fa-facebook-f', url: 'https://www.facebook.com/trimurti011/', label: 'Facebook' },
    { icon: 'fab fa-instagram', url: 'https://instagram.com/trimurticonstruction2021', label: 'Instagram' },
    { icon: 'fab fa-youtube', url: 'https://youtube.com/channel/UCxp8wj-H5hH6bRYXlw0Jgjw', label: 'YouTube' }
  ];

  quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/services', label: 'Our Services' },
    { path: '/projects', label: 'Projects' },
    { path: '/contact', label: 'Contact Us' }
  ];

  services = [
    'Township Developing',
    'Housing Solutions',
    'Land Dealing',
    'Construction',
    'Interior Design',
    'Legal Documentation'
  ];
}
