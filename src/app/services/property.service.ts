import { Injectable } from '@angular/core';

export interface Project {
  id: number;
  title: string;
  category: string;
  location: string;
  status: 'Completed' | 'Under Construction' | 'Upcoming';
  image: string;
  description: string;
}

export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface Stat {
  number: string;
  label: string;
  icon: string;
}

@Injectable({
  providedIn: 'root'
})
export class PropertyService {

  getStats(): Stat[] {
    return [
      { number: '33+', label: 'Years Experience', icon: 'fas fa-award' },
      { number: '500+', label: 'Happy Families', icon: 'fas fa-home' },
      { number: '50+', label: 'Projects Completed', icon: 'fas fa-building' },
      { number: '100%', label: 'Client Satisfaction', icon: 'fas fa-star' }
    ];
  }

  getServices(): Service[] {
    return [
      {
        id: 1,
        icon: 'fas fa-city',
        title: 'Township Developing',
        description: `Township is the landscape with the trend for staying with growing demand for luxury apartments.
        The shifting necessities and standard of living of India's residential property buyers who have much more
        than just a simple home on their thoughts. Townships have become the most required need for people nowadays
        even though they cost much higher than individual buildings. We develop world-class townships that offer
        modern living at affordable prices.`
      },
      {
        id: 2,
        icon: 'fas fa-home',
        title: 'Housing',
        description: `Housing is one's own belief and satisfaction. A person who basically wishlists the dream of
        buying their own house with the budget targeted brings all the joy and happiness. Well, this is one right
        place where you've come to get your house according to your requirements. We entitle your faith, we put in
        the best of our abilities to provide you the best among all the options you have. Dreaming coming into
        reality is what makes this world a better place to serve.`
      },
      {
        id: 3,
        icon: 'fas fa-map-marked-alt',
        title: 'Land Dealer',
        description: `We are one of the most trusted land dealers in Bihar with over three decades of experience.
        We help you find the perfect land plots whether for residential or commercial purposes. Our extensive
        network and local market knowledge ensures you get the best value for your investment. We handle all
        legal documentation and verification processes to ensure a smooth and secure transaction.`
      },
      {
        id: 4,
        icon: 'fas fa-hard-hat',
        title: 'Construction',
        description: `Trimurti K.B.Raj specializes in high-quality construction services using the latest
        building technologies and materials. From foundation to finishing, our experienced team ensures every
        detail is executed to perfection. We follow strict quality control measures and timelines to deliver
        your dream home on time and within budget.`
      },
      {
        id: 5,
        icon: 'fas fa-drafting-compass',
        title: 'Interior Design',
        description: `Our expert interior designers transform empty spaces into beautiful, functional homes
        that reflect your personal style. We offer complete interior design solutions from concept to execution,
        including space planning, furniture selection, color schemes, and custom millwork to create the perfect
        living environment.`
      },
      {
        id: 6,
        icon: 'fas fa-file-contract',
        title: 'Legal Documentation',
        description: `Navigating real estate legal procedures can be complex. Our experienced legal team
        handles all aspects of property documentation including sale deeds, title verification, registration,
        NOC processing, and compliance checks. We ensure every transaction is legally sound so you can invest
        with complete peace of mind.`
      }
    ];
  }

  getProjects(): Project[] {
    return [
      {
        id: 1,
        title: 'Sharda Heights',
        category: 'Residential',
        location: 'Danapur, Patna',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80',
        description: 'Premium residential complex with modern amenities'
      },
      {
        id: 2,
        title: 'Green Valley Township',
        category: 'Township',
        location: 'Phulwari Sharif, Patna',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80',
        description: 'Integrated township with parks, schools and shopping'
      },
      {
        id: 3,
        title: 'KB Raj Residency',
        category: 'Residential',
        location: 'Danapur, Patna',
        status: 'Under Construction',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80',
        description: 'Luxury 2 & 3 BHK apartments with premium finishes'
      },
      {
        id: 4,
        title: 'Trimurti Plaza',
        category: 'Commercial',
        location: 'Patna City',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80',
        description: 'Modern commercial spaces for business excellence'
      },
      {
        id: 5,
        title: 'Palm Garden Villas',
        category: 'Villa',
        location: 'Bailey Road, Patna',
        status: 'Upcoming',
        image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&q=80',
        description: 'Exclusive independent villas with garden spaces'
      },
      {
        id: 6,
        title: 'Harmony Enclave',
        category: 'Township',
        location: 'Khagaul, Patna',
        status: 'Under Construction',
        image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600&q=80',
        description: 'Modern township with smart home features'
      }
    ];
  }
}
