import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface ContactInfo {
  address: string;
  city: string;
  phones: string[];
  emails: string[];
  hours: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  constructor(private http: HttpClient) {}

  getContactInfo(): ContactInfo {
    return {
      address: 'Gavtal, Akhara Road, Tarkariya Bazar, Danapur Nizamat, Patna',
      city: 'Bihar, India',
      phones: ['+91 9308567719', '+91 6204755190', '06115-227653'],
      emails: ['info@trimurtikbraj.com', 'trimurti.kbraj@rediffmail.com'],
      hours: 'Mon to Sat 9am to 8pm'
    };
  }

  submitContactForm(formData: ContactForm): Observable<{ success: boolean; message: string }> {
    // Simulate API call - replace with real endpoint
    console.log('Contact form submitted:', formData);
    return of({ success: true, message: 'Your message has been sent successfully!' }).pipe(delay(1000));
  }
}
