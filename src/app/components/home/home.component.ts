import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PropertyService, Stat } from '../../services/property.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  stats: Stat[] = [];

  heroSlides = [
    {
      subtitle: 'HOUSE & LAND DEALER, TOWNSHIP DEVELOPER & BUILDER',
      title: 'TRIMURTI',
      brand: 'K.B.RAJ & GROUPS',
      tagline: 'Making Dream Homes a Reality Since 1986',
      bg: 'linear-gradient(135deg, rgba(13,32,53,0.92) 0%, rgba(26,60,94,0.85) 100%)'
    }
  ];

  features = [
    { icon: 'fas fa-shield-alt', title: '33+ Years of Trust', desc: 'Established in 1986, we have built our reputation on honesty and quality.' },
    { icon: 'fas fa-home', title: 'Complete Housing Solution', desc: 'From land acquisition to construction and interior design, we do it all.' },
    { icon: 'fas fa-handshake', title: 'Customer First', desc: 'Your satisfaction is our priority. We ensure every need is met with excellence.' },
    { icon: 'fas fa-map-marked-alt', title: 'Prime Locations', desc: 'All our projects are strategically located in prime areas of Bihar.' }
  ];

  constructor(private propertyService: PropertyService) {}

  ngOnInit() {
    this.stats = this.propertyService.getStats();
  }
}
