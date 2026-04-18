// ─── Category ────────────────────────────────────────────────────────────────
export type CategoryId = 'clinic' | 'coaching' | 'salon';
export type EntityId = number | string;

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
  id: EntityId;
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
  id: EntityId;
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
  id: EntityId;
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
  id: EntityId;
  title: string;
  description: string;
  imageUrl: string;
  tag: string;
  category: CategoryId;
}

export interface InquirySubmission {
  id: EntityId;
  name: string;
  phone: string;
  email: string | null;
  message: string;
  preferredService: string;
  submittedAt: string;
  updatedAt?: string;
  status: 'new' | 'contacted' | 'resolved';
  category: CategoryId;
}

export interface BookingSubmission {
  id: EntityId;
  name: string;
  phone: string;
  email: string | null;
  primaryChoice: string;   // treatment/course/service
  secondaryChoice: string | null; // doctor/class type/time
  tertiary: string | null;        // date/contact time
  notes: string;
  submittedAt: string;
  updatedAt?: string;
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
  newInquiries: number;
  totalServices: number;
  totalTeamMembers: number;
  totalTestimonials: number;
  totalGalleryItems: number;
}

export interface AdminUser {
  id: number;
  full_name: string;
  username: string;
  email: string;
  is_active: boolean;
  is_admin: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LoginCredentials {
  username_or_email: string;
  password: string;
}

export interface AuthTokenResponse {
  access_token: string;
  token_type: string;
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
