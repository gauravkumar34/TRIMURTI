import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PropertyService, Project } from '../../services/property.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements OnInit {
  projects: Project[] = [];
  filteredProjects: Project[] = [];
  activeFilter = 'All';

  filters = ['All', 'Completed', 'Under Construction', 'Upcoming'];

  galleryImages = [
    { src: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80', alt: 'Gallery 1', span: 'wide' },
    { src: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80', alt: 'Gallery 2', span: 'normal' },
    { src: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80', alt: 'Gallery 3', span: 'normal' },
    { src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80', alt: 'Gallery 4', span: 'normal' },
    { src: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600&q=80', alt: 'Gallery 5', span: 'wide' },
    { src: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=400&q=80', alt: 'Gallery 6', span: 'normal' },
    { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80', alt: 'Gallery 7', span: 'normal' },
    { src: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&q=80', alt: 'Gallery 8', span: 'normal' },
  ];

  facebookPosts = [
    'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Ftrimurti011%2Fposts%2F252320666412406&width=500&show_text=true&height=746&appId',
    'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Ftrimurti011%2Fposts%2F243252837319189&width=500&show_text=true&height=722&appId',
    'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Ftrimurti011%2Fposts%2F251109276533545&width=500&show_text=true&height=429&appId'
  ];

  constructor(private propertyService: PropertyService) {}

  ngOnInit() {
    this.projects = this.propertyService.getProjects();
    this.filteredProjects = [...this.projects];
  }

  setFilter(filter: string) {
    this.activeFilter = filter;
    if (filter === 'All') {
      this.filteredProjects = [...this.projects];
    } else {
      this.filteredProjects = this.projects.filter(p => p.status === filter);
    }
  }

  getStatusClass(status: string): string {
    return status.toLowerCase().replace(' ', '-');
  }
}
