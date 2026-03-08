import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PropertyService, Service } from '../../services/property.service';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent implements OnInit {
  services: Service[] = [];

  process = [
    { step: '01', title: 'Site Visit', icon: 'fas fa-map-marker-alt', desc: 'We meet customers at the site location and provide complete details.' },
    { step: '02', title: 'Consultation', icon: 'fas fa-comments', desc: 'Resolve all queries and doubts to ensure complete customer confidence.' },
    { step: '03', title: 'Agreement', icon: 'fas fa-file-signature', desc: 'Transparent documentation and legal process handled by our experts.' },
    { step: '04', title: 'Delivery', icon: 'fas fa-home', desc: 'On-time delivery of your dream home with guaranteed quality.' }
  ];

  constructor(private propertyService: PropertyService) {}

  ngOnInit() {
    this.services = this.propertyService.getServices();
  }
}
