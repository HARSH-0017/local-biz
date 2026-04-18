import type { CategoryConfig } from '@/types';

export const clinicConfig: CategoryConfig = {
  id: 'clinic',
  name: 'Clinic / Dental / Physio',
  emoji: '🏥',
  accentColor: '#0F766E',
  whatsappMessage: 'Hello! I would like to book an appointment at your clinic.',
  contactFormSubject: 'Patient Inquiry',
  serviceLabel: 'Treatment',
  teamRoleLabel: 'Doctor / Specialist',
  inquiryFormServiceLabel: 'Preferred Treatment',

  nav: {
    brand: 'HealthCare Plus',
    tagline: 'Your Health, Our Priority',
  },

  hero: {
    badge: '✦ Trusted by 5,000+ Patients',
    headline: 'Expert Care for\nYour Health & Wellbeing',
    subheadline:
      'Advanced treatments delivered by experienced doctors. Book your appointment today and take the first step toward a healthier life.',
    primaryCTA: 'Book Appointment',
    secondaryCTA: 'View Treatments',
    highlights: ['NABH Accredited', 'Expert Specialists', 'Same-Day Slots'],
  },

  labels: {
    services: 'Our Treatments',
    team: 'Our Doctors',
    testimonials: 'Patient Reviews',
    gallery: 'Our Facility',
    faq: 'Patient FAQs',
    contact: 'Contact & Location',
    booking: 'Book an Appointment',
    inquiry: 'Patient Inquiry',
  },

  booking: {
    primaryLabel: 'Select Treatment',
    primaryOptions: [
      'General Consultation',
      'Dental Cleaning',
      'Root Canal',
      'Teeth Whitening',
      'Physiotherapy Session',
      'Orthopedic Consultation',
      'Skin Consultation',
      'Eye Check-up',
    ],
    secondaryLabel: 'Preferred Doctor',
    secondaryOptions: [
      'Dr. Priya Sharma (General)',
      'Dr. Rahul Mehta (Dental)',
      'Dr. Ananya Singh (Physio)',
      'Dr. Karan Patel (Ortho)',
      'Any Available Doctor',
    ],
    tertiaryLabel: 'Preferred Date',
    tertiaryType: 'date',
  },

  cta: {
    main: 'Ready to Take Control of Your Health?',
    sub: 'Book a consultation today. Same-day appointments available for urgent care.',
    primaryButton: 'Book Appointment Now',
    secondaryButton: 'Call Us Now',
  },

  stats: [
    { value: '5,000+', label: 'Patients Treated', icon: '👥' },
    { value: '15+', label: 'Expert Specialists', icon: '👨‍⚕️' },
    { value: '98%', label: 'Patient Satisfaction', icon: '⭐' },
    { value: '12 Yrs', label: 'Of Excellence', icon: '🏆' },
  ],

  howItWorks: [
    {
      step: 1,
      title: 'Book Your Slot',
      description: 'Choose your preferred treatment and doctor. Pick a convenient date and time online.',
      icon: '📅',
    },
    {
      step: 2,
      title: 'Consult the Specialist',
      description: 'Meet your doctor for a thorough examination and personalized treatment plan.',
      icon: '🩺',
    },
    {
      step: 3,
      title: 'Receive Treatment',
      description: 'Get world-class treatment in our state-of-the-art facility with modern equipment.',
      icon: '💊',
    },
    {
      step: 4,
      title: 'Follow-Up Care',
      description: 'We track your recovery with scheduled follow-ups and ongoing support.',
      icon: '❤️',
    },
  ],

  benefits: [
    { icon: '🏥', title: 'NABH Accredited', description: 'Internationally recognized quality standards and protocols.' },
    { icon: '⚡', title: 'Same-Day Appointments', description: 'Urgent consultations available on the same day.' },
    { icon: '💊', title: 'Modern Equipment', description: 'Latest diagnostic and treatment technology.' },
    { icon: '🔒', title: 'Patient Privacy', description: 'Complete confidentiality and secure medical records.' },
    { icon: '📱', title: 'Digital Health Records', description: 'Access your reports and prescriptions online.' },
    { icon: '🚗', title: 'Easy Parking & Access', description: 'Ground floor facility with ample parking.' },
  ],

  faqPreview: [
    {
      id: 'c1',
      question: 'Do I need a referral to book an appointment?',
      answer: 'No referral is needed. You can directly book with any of our specialists through our website, phone, or WhatsApp.',
    },
    {
      id: 'c2',
      question: 'What insurance plans do you accept?',
      answer: 'We accept most major insurance plans including Star Health, HDFC Ergo, Bajaj Allianz, and more. Please call us to confirm.',
    },
    {
      id: 'c3',
      question: 'How early should I arrive for my appointment?',
      answer: 'Please arrive 10-15 minutes before your scheduled time to complete registration and paperwork.',
    },
    {
      id: 'c4',
      question: 'Are online consultations available?',
      answer: 'Yes, we offer video consultations for follow-up appointments and non-emergency consultations.',
    },
  ],
};
