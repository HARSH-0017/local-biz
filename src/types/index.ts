// ─── Category ────────────────────────────────────────────────────────────────
export type CategoryId = 'clinic' | 'coaching' | 'salon';

// ─── Config Types ─────────────────────────────────────────────────────────────
export interface HeroConfig {
  headline: string;
  subheadline: string;
  primaryCTA: string;
  secondaryCTA: string;
  badge: string;
  highlights: string[];
}

export interface NavConfig {
  brand: string;
  tagline: string;
}

export interface SectionLabels {
  services: string;
  team: string;
  testimonials: string;
  gallery: string;
  faq: string;
  contact: string;
  booking: string;
  inquiry: string;
}

export interface BookingFieldConfig {
  primaryLabel: string;        // treatment / course / service
  primaryOptions: string[];
  secondaryLabel: string;      // doctor / class type / preferred time
  secondaryOptions?: string[];
  tertiaryLabel: string;       // date / contact time / date+time
  tertiaryType: 'date' | 'select' | 'datetime';
  tertiaryOptions?: string[];
}

export interface CTAConfig {
  main: string;
  sub: string;
  primaryButton: string;
  secondaryButton: string;
}

export interface StatsConfig {
  value: string;
  label: string;
  icon: string;
}

export interface HowItWorksStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface BenefitItem {
  icon: string;
  title: string;
  description: string;
}

export interface CategoryConfig {
  id: CategoryId;
  name: string;
  emoji: string;
  nav: NavConfig;
  hero: HeroConfig;
  labels: SectionLabels;
  booking: BookingFieldConfig;
  cta: CTAConfig;
  stats: StatsConfig[];
  howItWorks: HowItWorksStep[];
  benefits: BenefitItem[];
  faqPreview: FAQItem[];
  accentColor: string;
  whatsappMessage: string;
  contactFormSubject: string;
  serviceLabel: string;  // singular
  teamRoleLabel: string;
  inquiryFormServiceLabel: string;
}

// ─── Data Types ───────────────────────────────────────────────────────────────
export interface Service {
  id: string;
  name: string;
  description: string;
  duration?: string;
  price: string;
  icon: string;
  badge?: string;
  popular?: boolean;
  category: CategoryId;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  experience: string;
  specialties: string[];
  rating: number;
  reviewCount: number;
  imageUrl: string;
  category: CategoryId;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  date: string;
  service: string;
  imageUrl: string;
  verified: boolean;
  category: CategoryId;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  tag: string;
  category: CategoryId;
}

export interface InquirySubmission {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  preferredService: string;
  submittedAt: string;
  status: 'new' | 'contacted' | 'resolved';
  category: CategoryId;
}

export interface BookingSubmission {
  id: string;
  name: string;
  phone: string;
  email: string;
  primaryChoice: string;   // treatment/course/service
  secondaryChoice: string; // doctor/class type/time
  tertiary: string;        // date/contact time
  notes: string;
  submittedAt: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  category: CategoryId;
}

export interface BusinessInfo {
  name: string;
  tagline: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  whatsapp: string;
  hours: { day: string; time: string }[];
  socialLinks: { platform: string; url: string; icon: string }[];
  mapEmbedUrl: string;
}

// ─── Admin Types ──────────────────────────────────────────────────────────────
export interface AdminStats {
  totalInquiries: number;
  totalBookings: number;
  pendingBookings: number;
  totalServices: number;
  totalTeamMembers: number;
  totalTestimonials: number;
}

// ─── Form Types ───────────────────────────────────────────────────────────────
export interface InquiryFormData {
  name: string;
  phone: string;
  email: string;
  message: string;
  preferredService: string;
}

export interface BookingFormData {
  name: string;
  phone: string;
  email: string;
  primaryChoice: string;
  secondaryChoice: string;
  tertiary: string;
  notes: string;
}
