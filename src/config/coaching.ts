import type { CategoryConfig } from '@/types';

export const coachingConfig: CategoryConfig = {
  id: 'coaching',
  name: 'Coaching / IELTS / Skill Center',
  emoji: '🎓',
  accentColor: '#1D4ED8',
  whatsappMessage: 'Hello! I want to know more about your courses and enroll.',
  contactFormSubject: 'Admission Inquiry',
  serviceLabel: 'Course',
  teamRoleLabel: 'Faculty / Trainer',
  inquiryFormServiceLabel: 'Course of Interest',

  nav: {
    brand: 'EduEdge Academy',
    tagline: 'Learn. Grow. Succeed.',
  },

  hero: {
    badge: '✦ 3,200+ Students Placed Successfully',
    headline: 'Unlock Your Potential\nwith Expert Coaching',
    subheadline:
      'Industry-aligned courses, experienced faculty, and proven results. Book a free demo class and discover why 3,200+ students chose us.',
    primaryCTA: 'Book Demo Class',
    secondaryCTA: 'Explore Courses',
    highlights: ['100% Placement Support', 'Expert Faculty', 'Flexible Batches'],
  },

  labels: {
    services: 'Our Courses',
    team: 'Our Faculty',
    testimonials: 'Student Reviews',
    gallery: 'Our Campus',
    faq: 'Admission FAQs',
    contact: 'Get in Touch',
    booking: 'Book a Demo Class',
    inquiry: 'Admission Inquiry',
  },

  booking: {
    primaryLabel: 'Select Course',
    primaryOptions: [
      'IELTS Preparation',
      'TOEFL Preparation',
      'PTE Academic',
      'Spoken English',
      'Business Communication',
      'Digital Marketing',
      'Data Analytics',
      'UI/UX Design',
    ],
    secondaryLabel: 'Preferred Class Type',
    secondaryOptions: ['Morning Batch', 'Evening Batch', 'Weekend Batch', 'Online (Live)', 'One-on-One'],
    tertiaryLabel: 'Best Time to Call',
    tertiaryType: 'select',
    tertiaryOptions: [
      '9:00 AM – 11:00 AM',
      '11:00 AM – 1:00 PM',
      '2:00 PM – 4:00 PM',
      '4:00 PM – 6:00 PM',
      '6:00 PM – 8:00 PM',
    ],
  },

  cta: {
    main: 'Your Dream Score is One Decision Away',
    sub: 'Join 3,200+ students who transformed their careers with EduEdge Academy.',
    primaryButton: 'Book Free Demo Class',
    secondaryButton: 'Download Brochure',
  },

  stats: [
    { value: '3,200+', label: 'Students Enrolled', icon: '🎓' },
    { value: '95%', label: 'Success Rate', icon: '📈' },
    { value: '20+', label: 'Expert Trainers', icon: '👩‍🏫' },
    { value: '8 Yrs', label: 'Coaching Excellence', icon: '🏆' },
  ],

  howItWorks: [
    {
      step: 1,
      title: 'Book a Free Demo',
      description: 'Attend a free demo class to experience our teaching methodology and meet the faculty.',
      icon: '📝',
    },
    {
      step: 2,
      title: 'Choose Your Batch',
      description: 'Pick from morning, evening, weekend, or online batches based on your schedule.',
      icon: '📅',
    },
    {
      step: 3,
      title: 'Learn & Practice',
      description: 'Interactive sessions, mock tests, and personalized feedback to ensure rapid progress.',
      icon: '📚',
    },
    {
      step: 4,
      title: 'Achieve Your Goal',
      description: 'Score confidently with our proven strategies, placement support, and alumni network.',
      icon: '🏅',
    },
  ],

  benefits: [
    { icon: '📊', title: 'Guaranteed Score Improvement', description: 'Band 7+ guarantee for IELTS with our structured program.' },
    { icon: '👩‍🏫', title: 'Expert Certified Faculty', description: 'British Council and Cambridge certified trainers.' },
    { icon: '🔄', title: 'Unlimited Mock Tests', description: 'Full-length practice tests with detailed analytics.' },
    { icon: '📱', title: 'Study App Access', description: 'Mobile learning with recorded sessions and flashcards.' },
    { icon: '🤝', title: 'Placement Assistance', description: '100% placement support with our 500+ company network.' },
    { icon: '🕐', title: 'Flexible Schedules', description: 'Morning, evening, weekend, and online batch options.' },
  ],

  faqPreview: [
    {
      id: 'e1',
      question: 'Is the demo class really free?',
      answer: 'Yes! Our demo class is completely free with no obligation to enroll. Experience our teaching style before committing.',
    },
    {
      id: 'e2',
      question: 'What IELTS score can I expect?',
      answer: 'Most of our students achieve Band 7 or above. We offer a score improvement guarantee — if you don\'t improve, we refund the fee.',
    },
    {
      id: 'e3',
      question: 'Are online classes as effective as offline?',
      answer: 'Absolutely. Our live online classes are fully interactive with the same curriculum, mock tests, and faculty support as offline.',
    },
    {
      id: 'e4',
      question: 'How long does each course take?',
      answer: 'IELTS and language courses run 4–8 weeks. Skill-based courses (Digital Marketing, Data Analytics) run 2–4 months.',
    },
  ],
};
