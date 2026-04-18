import type {
  Service,
  TeamMember,
  Testimonial,
  GalleryItem,
  InquirySubmission,
  BookingSubmission,
  BusinessInfo,
} from '@/types';

// ─── Business Info ─────────────────────────────────────────────────────────────
export const clinicBusinessInfo: BusinessInfo = {
  name: 'HealthCare Plus Clinic',
  tagline: 'Your Health, Our Priority',
  address: '42-B, Safdarjung Enclave, Ground Floor',
  city: 'New Delhi – 110029',
  phone: '+91 98100 11234',
  email: 'care@healthcareplus.in',
  whatsapp: '919810011234',
  hours: [
    { day: 'Monday – Saturday', time: '9:00 AM – 8:00 PM' },
    { day: 'Sunday', time: '10:00 AM – 3:00 PM' },
  ],
  socialLinks: [
    { platform: 'Instagram', url: '#', icon: 'instagram' },
    { platform: 'Facebook', url: '#', icon: 'facebook' },
    { platform: 'YouTube', url: '#', icon: 'youtube' },
  ],
  mapEmbedUrl: 'https://maps.google.com/?q=Safdarjung+Enclave+New+Delhi',
};

export const coachingBusinessInfo: BusinessInfo = {
  name: 'EduEdge Academy',
  tagline: 'Learn. Grow. Succeed.',
  address: '15, DLF Cyber Hub, 3rd Floor, Tower B',
  city: 'Gurugram – 122002',
  phone: '+91 98110 22345',
  email: 'admissions@eduedge.in',
  whatsapp: '919811022345',
  hours: [
    { day: 'Monday – Friday', time: '8:00 AM – 9:00 PM' },
    { day: 'Saturday – Sunday', time: '9:00 AM – 6:00 PM' },
  ],
  socialLinks: [
    { platform: 'Instagram', url: '#', icon: 'instagram' },
    { platform: 'YouTube', url: '#', icon: 'youtube' },
    { platform: 'LinkedIn', url: '#', icon: 'linkedin' },
  ],
  mapEmbedUrl: 'https://maps.google.com/?q=DLF+Cyber+Hub+Gurugram',
};

export const salonBusinessInfo: BusinessInfo = {
  name: 'Lumière Beauty Studio',
  tagline: 'Where Beauty Meets Artistry',
  address: '7, Khan Market, First Floor',
  city: 'New Delhi – 110003',
  phone: '+91 98120 33456',
  email: 'hello@lumierestudio.in',
  whatsapp: '919812033456',
  hours: [
    { day: 'Tuesday – Sunday', time: '10:00 AM – 8:00 PM' },
    { day: 'Monday', time: 'Closed' },
  ],
  socialLinks: [
    { platform: 'Instagram', url: '#', icon: 'instagram' },
    { platform: 'Facebook', url: '#', icon: 'facebook' },
    { platform: 'Pinterest', url: '#', icon: 'globe' },
  ],
  mapEmbedUrl: 'https://maps.google.com/?q=Khan+Market+New+Delhi',
};

// ─── Services ─────────────────────────────────────────────────────────────────
export const clinicServices: Service[] = [
  { id: 'cs1', name: 'General Consultation', description: 'Comprehensive health assessment with our experienced physicians.', duration: '30 min', price: '₹500', icon: '🩺', category: 'clinic' },
  { id: 'cs2', name: 'Dental Cleaning', description: 'Professional scaling and polishing for a healthy, bright smile.', duration: '45 min', price: '₹1,200', icon: '🦷', badge: 'Popular', popular: true, category: 'clinic' },
  { id: 'cs3', name: 'Root Canal Treatment', description: 'Painless root canal with advanced technology and sedation options.', duration: '90 min', price: '₹8,000', icon: '😷', category: 'clinic' },
  { id: 'cs4', name: 'Physiotherapy Session', description: 'Targeted physiotherapy for sports injuries, back pain, and rehabilitation.', duration: '60 min', price: '₹800', icon: '🏃', badge: 'Popular', popular: true, category: 'clinic' },
  { id: 'cs5', name: 'Teeth Whitening', description: 'Professional laser whitening for a radiant, confident smile.', duration: '60 min', price: '₹6,000', icon: '✨', category: 'clinic' },
  { id: 'cs6', name: 'Orthopedic Consultation', description: 'Expert assessment of joint, bone, and muscle conditions.', duration: '30 min', price: '₹700', icon: '🦴', category: 'clinic' },
];

export const coachingServices: Service[] = [
  { id: 'es1', name: 'IELTS Preparation', description: 'Complete 4-skill IELTS training with 50+ mock tests and score guarantee.', duration: '6 weeks', price: '₹12,000', icon: '🎯', badge: 'Best Seller', popular: true, category: 'coaching' },
  { id: 'es2', name: 'TOEFL Preparation', description: 'Intensive TOEFL coaching with iBT-format practice and expert feedback.', duration: '5 weeks', price: '₹10,000', icon: '📝', category: 'coaching' },
  { id: 'es3', name: 'Spoken English', description: 'Build fluency, confidence, and professional communication skills.', duration: '8 weeks', price: '₹6,000', icon: '🗣️', badge: 'Popular', popular: true, category: 'coaching' },
  { id: 'es4', name: 'Digital Marketing', description: 'Master SEO, social media, Google Ads, and content marketing.', duration: '3 months', price: '₹18,000', icon: '📱', category: 'coaching' },
  { id: 'es5', name: 'Data Analytics', description: 'Excel, SQL, Power BI, and Python for data-driven decision making.', duration: '4 months', price: '₹22,000', icon: '📊', category: 'coaching' },
  { id: 'es6', name: 'Business Communication', description: 'Professional writing, presentation skills, and corporate etiquette.', duration: '4 weeks', price: '₹8,000', icon: '💼', category: 'coaching' },
];

export const salonServices: Service[] = [
  { id: 'ss1', name: 'Bridal Makeup', description: 'Complete bridal transformation with HD, airbrush, or natural looks. Includes hair styling.', duration: '4–5 hrs', price: '₹25,000', icon: '👰', badge: 'Signature', popular: true, category: 'salon' },
  { id: 'ss2', name: 'Party Makeup', description: 'Glamorous evening and party looks with long-lasting professional products.', duration: '90 min', price: '₹3,500', icon: '💄', badge: 'Popular', popular: true, category: 'salon' },
  { id: 'ss3', name: 'Keratin Treatment', description: 'Smooth, frizz-free hair for 3–6 months with professional keratin.', duration: '3 hrs', price: '₹6,000', icon: '💆', category: 'salon' },
  { id: 'ss4', name: 'Hair Colour & Highlights', description: 'Full colour, balayage, ombre, and highlights using Wella or Schwarzkopf.', duration: '2–3 hrs', price: '₹3,000', icon: '🎨', category: 'salon' },
  { id: 'ss5', name: 'Full Body Spa', description: 'Relaxing full-body massage with aromatherapy and luxury oils.', duration: '2 hrs', price: '₹4,500', icon: '🧖', category: 'salon' },
  { id: 'ss6', name: 'Pre-Bridal Package', description: 'Complete 5-session bridal prep package: facials, waxing, and hair treatments.', duration: '5 sessions', price: '₹35,000', icon: '✨', badge: 'Best Value', category: 'salon' },
];

// ─── Team Members ──────────────────────────────────────────────────────────────
export const clinicTeam: TeamMember[] = [
  { id: 'ct1', name: 'Dr. Priya Sharma', role: 'Chief Physician & Internal Medicine', bio: 'MBBS, MD from AIIMS Delhi. 14 years of clinical experience specializing in preventive care and chronic disease management.', experience: '14 years', specialties: ['General Medicine', 'Preventive Care', 'Diabetes Management'], rating: 4.9, reviewCount: 312, imageUrl: 'https://randomuser.me/api/portraits/women/44.jpg', category: 'clinic' },
  { id: 'ct2', name: 'Dr. Rahul Mehta', role: 'Senior Dental Surgeon', bio: 'BDS, MDS (Prosthodontics). Expert in cosmetic and restorative dentistry with 10+ years of pain-free treatment experience.', experience: '10 years', specialties: ['Cosmetic Dentistry', 'Implants', 'Orthodontics'], rating: 4.8, reviewCount: 285, imageUrl: 'https://randomuser.me/api/portraits/men/32.jpg', category: 'clinic' },
  { id: 'ct3', name: 'Dr. Ananya Singh', role: 'Lead Physiotherapist', bio: 'MPT (Musculoskeletal) from Delhi University. Specialist in sports rehabilitation and chronic pain management.', experience: '8 years', specialties: ['Sports Rehab', 'Spine Care', 'Post-Surgery Recovery'], rating: 4.9, reviewCount: 198, imageUrl: 'https://randomuser.me/api/portraits/women/65.jpg', category: 'clinic' },
  { id: 'ct4', name: 'Dr. Karan Patel', role: 'Orthopedic Consultant', bio: 'MS Ortho from MAMC Delhi. Specializes in knee, shoulder, and joint disorders with minimally invasive techniques.', experience: '12 years', specialties: ['Joint Replacement', 'Sports Injuries', 'Spine Surgery'], rating: 4.7, reviewCount: 154, imageUrl: 'https://randomuser.me/api/portraits/men/58.jpg', category: 'clinic' },
];

export const coachingTeam: TeamMember[] = [
  { id: 'et1', name: 'Ms. Deepika Nair', role: 'IELTS & TOEFL Head Trainer', bio: 'Cambridge DELTA certified. Former British Council associate trainer with an enviable track record of Band 8+ students.', experience: '11 years', specialties: ['Academic Writing', 'Speaking', 'Listening'], rating: 4.9, reviewCount: 420, imageUrl: 'https://randomuser.me/api/portraits/women/52.jpg', category: 'coaching' },
  { id: 'et2', name: 'Mr. Rohan Kapoor', role: 'Digital Marketing Trainer', bio: 'Google and HubSpot certified. Ex-Marketing Head at Times Internet. Trained 800+ professionals across industries.', experience: '9 years', specialties: ['SEO', 'Google Ads', 'Content Strategy'], rating: 4.8, reviewCount: 310, imageUrl: 'https://randomuser.me/api/portraits/men/45.jpg', category: 'coaching' },
  { id: 'et3', name: 'Ms. Sneha Verma', role: 'Business English & Communication', bio: 'MA English (Literature) from JNU. Corporate trainer for Fortune 500 companies and government bodies.', experience: '7 years', specialties: ['Business Writing', 'Presentation Skills', 'Interview Coaching'], rating: 4.9, reviewCount: 265, imageUrl: 'https://randomuser.me/api/portraits/women/33.jpg', category: 'coaching' },
  { id: 'et4', name: 'Mr. Arjun Das', role: 'Data Analytics Trainer', bio: 'IIT Delhi alumni. Data scientist turned educator. Expert in Python, SQL, Tableau, and machine learning fundamentals.', experience: '6 years', specialties: ['Python', 'SQL', 'Power BI'], rating: 4.8, reviewCount: 189, imageUrl: 'https://randomuser.me/api/portraits/men/67.jpg', category: 'coaching' },
];

export const salonTeam: TeamMember[] = [
  { id: 'st1', name: 'Aisha Khan', role: 'Lead Bridal Artist & Studio Director', bio: 'Award-winning makeup artist with Vogue India and Femina features. Trained in London and Mumbai with 500+ bridal makeovers.', experience: '13 years', specialties: ['Bridal Makeup', 'Airbrush', 'HD Makeup'], rating: 5.0, reviewCount: 530, imageUrl: 'https://randomuser.me/api/portraits/women/25.jpg', category: 'salon' },
  { id: 'st2', name: 'Neha Gupta', role: 'Senior Hair Stylist', bio: 'Schwarzkopf Academy certified. Expert in colour correction, balayage, and keratin treatments. International competition winner.', experience: '9 years', specialties: ['Balayage', 'Colour Correction', 'Keratin'], rating: 4.9, reviewCount: 380, imageUrl: 'https://randomuser.me/api/portraits/women/68.jpg', category: 'salon' },
  { id: 'st3', name: 'Priyanka Roy', role: 'Skincare & Facial Specialist', bio: 'CIDESCO certified aesthetician. Specialist in advanced facials, chemical peels, and skin rejuvenation.', experience: '7 years', specialties: ['Advanced Facials', 'Peels', 'Skin Analysis'], rating: 4.8, reviewCount: 290, imageUrl: 'https://randomuser.me/api/portraits/women/55.jpg', category: 'salon' },
  { id: 'st4', name: 'Divya Shah', role: 'Nail Art Specialist & Spa Therapist', bio: 'OPI and CND certified nail technician. Known for intricate nail art and creative designs for brides and occasions.', experience: '5 years', specialties: ['Gel Nails', 'Nail Art', 'Spa Treatments'], rating: 4.9, reviewCount: 210, imageUrl: 'https://randomuser.me/api/portraits/women/41.jpg', category: 'salon' },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────
export const clinicTestimonials: Testimonial[] = [
  { id: 'ctes1', name: 'Meera Joshi', role: 'Patient – Physiotherapy', content: 'I had severe back pain for 2 years and tried everything. Dr. Ananya\'s physiotherapy plan changed my life completely. Within 8 weeks, I was pain-free. The clinic is spotlessly clean and the staff is incredibly caring.', rating: 5, date: 'March 2024', service: 'Physiotherapy', imageUrl: 'https://randomuser.me/api/portraits/women/42.jpg', verified: true, category: 'clinic' },
  { id: 'ctes2', name: 'Rajesh Kumar', role: 'Patient – Dental', content: 'Finally found a dentist who doesn\'t make me anxious! Dr. Rahul did my root canal so painlessly that I was shocked. The digital X-rays and modern equipment really make a difference. Highly recommend this clinic.', rating: 5, date: 'February 2024', service: 'Root Canal', imageUrl: 'https://randomuser.me/api/portraits/men/39.jpg', verified: true, category: 'clinic' },
  { id: 'ctes3', name: 'Sunita Agarwal', role: 'Patient – General Medicine', content: 'Dr. Priya takes time to actually listen. She explained everything clearly and her diagnosis was spot-on. The online booking was seamless and wait time was minimal. This is what healthcare should feel like.', rating: 5, date: 'January 2024', service: 'General Consultation', imageUrl: 'https://randomuser.me/api/portraits/women/71.jpg', verified: true, category: 'clinic' },
  { id: 'ctes4', name: 'Vikram Singh', role: 'Patient – Teeth Whitening', content: 'Whitening results were incredible — 8 shades lighter in one session! The procedure was comfortable, the staff was professional, and the price was very reasonable for the quality. Will definitely be back.', rating: 4, date: 'December 2023', service: 'Teeth Whitening', imageUrl: 'https://randomuser.me/api/portraits/men/52.jpg', verified: true, category: 'clinic' },
];

export const coachingTestimonials: Testimonial[] = [
  { id: 'etes1', name: 'Prachi Sharma', role: 'IELTS Student – Band 8.0', content: 'I scored Band 8 on my first attempt! Deepika ma\'am\'s writing classes were transformative. The mock tests are exactly like the real exam. I\'m now studying in Canada, and EduEdge made it possible.', rating: 5, date: 'March 2024', service: 'IELTS Preparation', imageUrl: 'https://randomuser.me/api/portraits/women/28.jpg', verified: true, category: 'coaching' },
  { id: 'etes2', name: 'Aditya Bose', role: 'Digital Marketing Student', content: 'Rohan sir doesn\'t just teach theory — he runs live campaigns in class! I got placed at a digital agency 2 weeks after completing the course. The curriculum is perfectly aligned with industry needs.', rating: 5, date: 'February 2024', service: 'Digital Marketing', imageUrl: 'https://randomuser.me/api/portraits/men/27.jpg', verified: true, category: 'coaching' },
  { id: 'etes3', name: 'Kavita Menon', role: 'Business English Student', content: 'I was terrified of presentations before joining. Sneha ma\'am\'s communication course rebuilt my confidence completely. Now I present to senior management without anxiety. Life-changing experience.', rating: 5, date: 'January 2024', service: 'Business Communication', imageUrl: 'https://randomuser.me/api/portraits/women/60.jpg', verified: true, category: 'coaching' },
  { id: 'etes4', name: 'Rahul Tiwari', role: 'Data Analytics Student', content: 'Arjun sir makes Python feel easy! The course had real-world projects, not just theory. I went from zero coding knowledge to landing a data analyst role in 4 months. Best investment of my career.', rating: 5, date: 'December 2023', service: 'Data Analytics', imageUrl: 'https://randomuser.me/api/portraits/men/74.jpg', verified: true, category: 'coaching' },
];

export const salonTestimonials: Testimonial[] = [
  { id: 'stes1', name: 'Riya Kapoor', role: 'Bride – December Wedding', content: 'Aisha is a magician! I cried when I saw myself in the mirror — in the most beautiful way. She understood my vision perfectly and delivered a look that made everyone turn around. She\'s worth every rupee and more.', rating: 5, date: 'December 2023', service: 'Bridal Makeup', imageUrl: 'https://randomuser.me/api/portraits/women/35.jpg', verified: true, category: 'salon' },
  { id: 'stes2', name: 'Tina Malhotra', role: 'Regular Client', content: 'Been a client for 3 years. Neha\'s hair expertise is unmatched — she fixed my colour disaster from another salon perfectly. The studio is luxurious, hygienic, and genuinely relaxing. I don\'t go anywhere else.', rating: 5, date: 'February 2024', service: 'Colour Correction', imageUrl: 'https://randomuser.me/api/portraits/women/49.jpg', verified: true, category: 'salon' },
  { id: 'stes3', name: 'Anita Desai', role: 'Spa Client', content: 'The full body spa was heavenly. Priyanka\'s facial left my skin glowing for a week. The products, ambiance, music — everything was perfect. This isn\'t just a salon, it\'s a sanctuary.', rating: 5, date: 'March 2024', service: 'Body Spa & Facial', imageUrl: 'https://randomuser.me/api/portraits/women/63.jpg', verified: true, category: 'salon' },
  { id: 'stes4', name: 'Sanya Arora', role: 'Party Makeup Client', content: 'Got party makeup done for my sister\'s wedding. Divya\'s nail art matched my outfit perfectly and Aisha\'s makeup lasted all night through dancing, food, and photos! Absolutely worth it.', rating: 5, date: 'January 2024', service: 'Party Makeup + Nail Art', imageUrl: 'https://randomuser.me/api/portraits/women/17.jpg', verified: true, category: 'salon' },
];

// ─── Gallery ──────────────────────────────────────────────────────────────────
const galleryBase = 'https://images.unsplash.com';

export const clinicGallery: GalleryItem[] = [
  { id: 'cg1', title: 'Reception & Waiting Area', description: 'Comfortable and welcoming reception with minimal wait times.', imageUrl: `${galleryBase}/photo-1519494026892-80bbd2d6fd0d?w=600`, tag: 'Facility', category: 'clinic' },
  { id: 'cg2', title: 'Dental Treatment Room', description: 'State-of-the-art dental suite with CBCT and digital X-rays.', imageUrl: `${galleryBase}/photo-1588776814546-daab30f310ce?w=600`, tag: 'Dental', category: 'clinic' },
  { id: 'cg3', title: 'Physiotherapy Studio', description: 'Fully equipped rehab studio with latest physio equipment.', imageUrl: `${galleryBase}/photo-1571019613454-1cb2f99b2d8b?w=600`, tag: 'Physio', category: 'clinic' },
  { id: 'cg4', title: 'Consultation Room', description: 'Private, comfortable consultation rooms for focused care.', imageUrl: `${galleryBase}/photo-1516549655169-df83a0774514?w=600`, tag: 'Facility', category: 'clinic' },
  { id: 'cg5', title: 'Diagnostic Lab', description: 'In-house pathology lab for fast and accurate reports.', imageUrl: `${galleryBase}/photo-1582560475093-ba66accbc424?w=600`, tag: 'Lab', category: 'clinic' },
  { id: 'cg6', title: 'Orthopedic Suite', description: 'Specialized ortho consultation and treatment facility.', imageUrl: `${galleryBase}/photo-1559757148-5c350d0d3c56?w=600`, tag: 'Ortho', category: 'clinic' },
];

export const coachingGallery: GalleryItem[] = [
  { id: 'eg1', title: 'Modern Classrooms', description: 'Smart classrooms with projectors, whiteboards, and AC.', imageUrl: `${galleryBase}/photo-1524178232363-1fb2b075b655?w=600`, tag: 'Campus', category: 'coaching' },
  { id: 'eg2', title: 'Language Lab', description: 'Dedicated IELTS and language lab with headsets and listening pods.', imageUrl: `${galleryBase}/photo-1434030216411-0b793f4b4173?w=600`, tag: 'Lab', category: 'coaching' },
  { id: 'eg3', title: 'Student Lounge', description: 'Relaxed study lounge with books, Wi-Fi, and coffee.', imageUrl: `${galleryBase}/photo-1541339907198-e08756dedf3f?w=600`, tag: 'Campus', category: 'coaching' },
  { id: 'eg4', title: 'Results Board', description: 'Our students\' achievements — Band 7.5+ and placements.', imageUrl: `${galleryBase}/photo-1606761568499-6d2451b23c66?w=600`, tag: 'Results', category: 'coaching' },
  { id: 'eg5', title: 'Online Learning Setup', description: 'Professional studio for live online classes.', imageUrl: `${galleryBase}/photo-1593642632559-0c6d3fc62b89?w=600`, tag: 'Online', category: 'coaching' },
  { id: 'eg6', title: 'Graduation Ceremony', description: 'Annual batch completion and success celebration event.', imageUrl: `${galleryBase}/photo-1523580494863-6f3031224c94?w=600`, tag: 'Events', category: 'coaching' },
];

export const salonGallery: GalleryItem[] = [
  { id: 'sg1', title: 'Bridal Transformation', description: 'Classic Indian bridal look with intricate eye makeup.', imageUrl: `${galleryBase}/photo-1607006344380-b6775a0824a7?w=600`, tag: 'Bridal', category: 'salon' },
  { id: 'sg2', title: 'Studio Interior', description: 'Our luxury studio — elegant, hygienic, and relaxing.', imageUrl: `${galleryBase}/photo-1560066984-138dadb4c035?w=600`, tag: 'Studio', category: 'salon' },
  { id: 'sg3', title: 'Hair Colour Work', description: 'Balayage and highlights by our certified hair team.', imageUrl: `${galleryBase}/photo-1522337360788-8b13dee7a37e?w=600`, tag: 'Hair', category: 'salon' },
  { id: 'sg4', title: 'Nail Art Showcase', description: 'Intricate floral and geometric nail art for brides.', imageUrl: `${galleryBase}/photo-1604654894610-df63bc536371?w=600`, tag: 'Nails', category: 'salon' },
  { id: 'sg5', title: 'Spa Suite', description: 'Serene spa suite for complete relaxation and rejuvenation.', imageUrl: `${galleryBase}/photo-1544161515-4ab6ce6db874?w=600`, tag: 'Spa', category: 'salon' },
  { id: 'sg6', title: 'Party Glam Look', description: 'Bold, glamorous party makeup for special occasions.', imageUrl: `${galleryBase}/photo-1583001809873-a128495da465?w=600`, tag: 'Party', category: 'salon' },
];

// ─── Mock Inquiries ───────────────────────────────────────────────────────────
export const mockInquiries: InquirySubmission[] = [
  { id: 'inq1', name: 'Rohan Sharma', phone: '9810012345', email: 'rohan@email.com', message: 'I have been having back pain for 3 months. Would like to consult.', preferredService: 'Physiotherapy', submittedAt: '2024-03-15T10:30:00Z', status: 'contacted', category: 'clinic' },
  { id: 'inq2', name: 'Priya Verma', phone: '9820023456', email: 'priya@email.com', message: 'Interested in IELTS preparation course. What are the batch timings?', preferredService: 'IELTS Preparation', submittedAt: '2024-03-16T14:20:00Z', status: 'new', category: 'coaching' },
  { id: 'inq3', name: 'Anjali Mehta', phone: '9830034567', email: 'anjali@email.com', message: 'My wedding is in December. Would like to know about bridal packages.', preferredService: 'Bridal Makeup', submittedAt: '2024-03-17T09:15:00Z', status: 'new', category: 'salon' },
  { id: 'inq4', name: 'Sanjay Patel', phone: '9840045678', email: 'sanjay@email.com', message: 'Need dental cleaning and teeth whitening. Can I book both together?', preferredService: 'Dental Cleaning', submittedAt: '2024-03-14T16:45:00Z', status: 'resolved', category: 'clinic' },
  { id: 'inq5', name: 'Meghna Singh', phone: '9850056789', email: 'meghna@email.com', message: 'Interested in Data Analytics course. What is the job placement rate?', preferredService: 'Data Analytics', submittedAt: '2024-03-13T11:00:00Z', status: 'contacted', category: 'coaching' },
];

// ─── Mock Bookings ─────────────────────────────────────────────────────────────
export const mockBookings: BookingSubmission[] = [
  { id: 'bk1', name: 'Amit Gupta', phone: '9860067890', email: 'amit@email.com', primaryChoice: 'Root Canal', secondaryChoice: 'Dr. Rahul Mehta', tertiary: '2024-03-20', notes: 'Have dental anxiety, please be gentle', submittedAt: '2024-03-15T09:00:00Z', status: 'confirmed', category: 'clinic' },
  { id: 'bk2', name: 'Nisha Agarwal', phone: '9870078901', email: 'nisha@email.com', primaryChoice: 'IELTS Preparation', secondaryChoice: 'Morning Batch', tertiary: '9:00 AM – 11:00 AM', notes: 'Target: Band 7.5 for Canada PR', submittedAt: '2024-03-16T10:00:00Z', status: 'pending', category: 'coaching' },
  { id: 'bk3', name: 'Kriti Malhotra', phone: '9880089012', email: 'kriti@email.com', primaryChoice: 'Bridal Makeup', secondaryChoice: 'Aisha Khan', tertiary: '2024-04-15T10:00', notes: 'Traditional Punjabi bride look preferred', submittedAt: '2024-03-17T12:00:00Z', status: 'confirmed', category: 'salon' },
  { id: 'bk4', name: 'Dev Kapoor', phone: '9890090123', email: 'dev@email.com', primaryChoice: 'Physiotherapy Session', secondaryChoice: 'Dr. Ananya Singh', tertiary: '2024-03-22', notes: 'Knee injury from football', submittedAt: '2024-03-14T08:00:00Z', status: 'completed', category: 'clinic' },
  { id: 'bk5', name: 'Pallavi Joshi', phone: '9800001234', email: 'pallavi@email.com', primaryChoice: 'Keratin Treatment', secondaryChoice: 'Neha Gupta', tertiary: '2024-03-25T14:00', notes: 'Very long hair, please budget extra time', submittedAt: '2024-03-18T15:00:00Z', status: 'pending', category: 'salon' },
];

// ─── Aggregated exports ────────────────────────────────────────────────────────
export const allServices = { clinic: clinicServices, coaching: coachingServices, salon: salonServices };
export const allTeam = { clinic: clinicTeam, coaching: coachingTeam, salon: salonTeam };
export const allTestimonials = { clinic: clinicTestimonials, coaching: coachingTestimonials, salon: salonTestimonials };
export const allGallery = { clinic: clinicGallery, coaching: coachingGallery, salon: salonGallery };
export const allBusinessInfo = { clinic: clinicBusinessInfo, coaching: coachingBusinessInfo, salon: salonBusinessInfo };
