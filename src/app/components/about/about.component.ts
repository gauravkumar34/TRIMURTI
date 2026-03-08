import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {

  sections = [
    {
      title: 'About Us',
      heading: '"Make your dream home come true with us, a complete housing solution."',
      text: `Trimurti K.B.Raj set its foundation 3 decades back with a big dream of reaching and named it Dimensions.
             The thought and leap towards belief grew so rapidly — Trimurti K.B.Raj is an esteemed, reputed,
             trustworthy and top builder choice.`,
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=700&q=80',
      imgAlt: 'About Trimurti',
      reverse: false
    },
    {
      title: 'How We Work',
      heading: 'Our Customer-First Approach',
      text: `We believe in self-satisfaction of our customers. Firstly, we meet the customers at the site location
             & details are provided to the customers. They can ask any query or doubts running through their minds.
             We try to resolve all the doubts and assure that the customer's consent is fulfilled.`,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&q=80',
      imgAlt: 'How We Work',
      reverse: true
    },
    {
      title: 'What We Do',
      heading: 'Innovation Meets Affordability',
      text: `Innovation is the key to our growth and when we think of Homes for you, we think of your life bright
             with the joys of everyday living, interaction, emotions and yet keep ourselves cost-conscious until
             we come up with a masterpiece. Trimurti K.B.Raj specializes in offering affordable housing and all
             our projects are well priced to suit your investment.`,
      image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=700&q=80',
      imgAlt: 'What We Do',
      reverse: false
    },
    {
      title: 'Why Choose Us',
      heading: '33+ Years of Trust & Excellence',
      text: `A consistency of our values, methods and principles is reflected in all our projects. Our thoughts
             and actions are based on morals rather than personal gains. An experience of more than 3 decades
             makes us one of the most trusted real estate developers. Definitely, our foundations are built on
             trust from last 33 years.`,
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=700&q=80',
      imgAlt: 'Why Choose Us',
      reverse: true
    }
  ];

  profileImages = [
    { src: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=300&h=340&q=80&fit=crop', alt: 'Profile 1' },
    { src: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=300&h=340&q=80&fit=crop', alt: 'Profile 2' },
    { src: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=300&h=340&q=80&fit=crop', alt: 'Profile 3' },
    { src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=300&h=340&q=80&fit=crop', alt: 'Profile 4' },
    { src: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=300&h=340&q=80&fit=crop', alt: 'Profile 5' },
    { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=300&h=340&q=80&fit=crop', alt: 'Profile 6' },
  ];
}
