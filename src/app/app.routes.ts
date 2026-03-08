import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { ServicesComponent } from './components/services/services.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ContactComponent } from './components/contact/contact.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'TRIMURTI K.B.RAJ - Home' },
  { path: 'about', component: AboutComponent, title: 'About - TRIMURTI K.B.RAJ' },
  { path: 'services', component: ServicesComponent, title: 'Services - TRIMURTI K.B.RAJ' },
  { path: 'projects', component: ProjectsComponent, title: 'Projects - TRIMURTI K.B.RAJ' },
  { path: 'contact', component: ContactComponent, title: 'Contact - TRIMURTI K.B.RAJ' },
  { path: '**', redirectTo: '' }
];
