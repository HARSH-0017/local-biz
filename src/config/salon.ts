import type { CategoryConfig } from '@/types';

export const salonConfig: CategoryConfig = {
  id: 'salon',
  name: 'Salon / Spa / Bridal Studio',
  emoji: '💄',
  accentColor: '#F59E0B',
  whatsappMessage: 'Hello! I would like to book a session at your salon.',
  contactFormSubject: 'Service Inquiry',
  serviceLabel: 'Service',
  teamRoleLabel: 'Stylist / Artist',
  inquiryFormServiceLabel: 'Service of Interest',

  nav: {
    brand: 'Lumière Studio',
    tagline: 'Where Beauty Meets Artistry',
  },

  hero: {
    badge: '✦ 4,500+ Happy Clients — Rated 4.9★',
    headline: 'Feel Radiant,\nLook Extraordinary',
    subheadline:
      'Premium beauty services crafted by award-winning stylists. From bridal transformations to everyday glow — your beauty is our art.',
    primaryCTA: 'Book Session',
    secondaryCTA: 'View Services',
    highlights: ['Award-Winning Stylists', 'Luxury Products', 'Bridal Specialist'],
  },

  labels: {
    services: 'Our Services',
    team: 'Our Stylists',
    testimonials: 'Client Reviews',
    gallery: 'Our Work',
    faq: 'Beauty FAQs',
    contact: 'Visit & Contact',
    booking: 'Book a Session',
    inquiry: 'Service Inquiry',
  },

  booking: {
    primaryLabel: 'Select Service',
    primaryOptions: [
      'Bridal Makeup',
      'Party Makeup',
      'Hair Cut & Styling',
      'Hair Colour',
      'Keratin Treatment',
      'Facial & Cleanup',
      'Full Body Waxing',
      'Nail Art',
      'Body Spa Package',
      'Pre-Bridal Package',
    ],
    secondaryLabel: 'Preferred Stylist',
    secondaryOptions: [
      'Aisha Khan (Bridal Specialist)',
      'Neha Gupta (Hair Expert)',
      'Priyanka Roy (Skincare)',
      'Divya Shah (Nail Artist)',
      'Any Available Stylist',
    ],
    tertiaryLabel: 'Preferred Date & Time',
    tertiaryType: 'datetime',
  },

  cta: {
    main: 'Ready for Your Glow-Up Moment?',
    sub: 'Book your session today. Walk-ins welcome, appointments preferred.',
    primaryButton: 'Book My Session Now',
    secondaryButton: 'WhatsApp Us',
  },

  stats: [
    { value: '4,500+', label: 'Happy Clients', icon: '💅' },
    { value: '12+', label: 'Expert Stylists', icon: '✂️' },
    { value: '4.9★', label: 'Google Rating', icon: '⭐' },
    { value: '500+', label: 'Bridal Clients', icon: '👰' },
  ],

  howItWorks: [
    {
      step: 1,
      title: 'Choose Your Service',
      description: 'Browse our services and select what you need — from express touch-ups to full bridal packages.',
      icon: '💄',
    },
    {
      step: 2,
      title: 'Pick Your Stylist & Slot',
      description: 'Select your preferred stylist and a time that works for you. Book online in under 2 minutes.',
      icon: '📅',
    },
    {
      step: 3,
      title: 'Get Pampered',
      description: 'Sit back and enjoy a luxury experience with premium products and expert hands.',
      icon: '✨',
    },
    {
      step: 4,
      title: 'Leave Glowing',
      description: 'Walk out with stunning results and personalized aftercare tips to maintain your look.',
      icon: '🌟',
    },
  ],

  benefits: [
    { icon: '👑', title: 'Luxury Brands Only', description: 'We use Schwarzkopf, Wella, MAC, and other premium products.' },
    { icon: '🎨', title: 'Certified Stylists', description: 'All stylists are internationally certified with 5+ years of experience.' },
    { icon: '👰', title: 'Bridal Specialists', description: 'Dedicated bridal team for pre-bridal and wedding day packages.' },
    { icon: '🧖', title: 'Hygienic Standards', description: 'Sterilized tools, single-use applicators, and salon-grade sanitization.' },
    { icon: '📸', title: 'Portfolio Matching', description: 'Show us your inspiration — we recreate it to perfection.' },
    { icon: '🏡', title: 'Home Service Available', description: 'At-home bridal and party services available on request.' },
  ],

  faqPreview: [
    {
      id: 's1',
      question: 'How far in advance should I book bridal makeup?',
      answer: 'We recommend booking bridal services at least 2–3 months in advance, especially for weekend dates and peak wedding season.',
    },
    {
      id: 's2',
      question: 'Do you offer trials before the wedding?',
      answer: 'Yes! We offer a bridal trial session so you can see the look before the big day and request any changes.',
    },
    {
      id: 's3',
      question: 'What products do you use?',
      answer: 'We exclusively use premium international brands including Schwarzkopf, Wella, MAC, L\'Oréal Professional, and OPI.',
    },
    {
      id: 's4',
      question: 'Do you offer home service?',
      answer: 'Yes, we offer home bridal and party services. Please contact us at least a week in advance for home service booking.',
    },
  ],
};
