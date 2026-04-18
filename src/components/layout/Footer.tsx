'use client';

import Link from 'next/link';
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube, Linkedin, Globe } from 'lucide-react';
import { useCategoryContext } from '@/hooks/useCategory';
import { allBusinessInfo } from '@/data';
import { getWhatsAppUrl } from '@/lib/utils';

const iconMap: Record<string, React.ElementType> = {
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
  linkedin: Linkedin,
  globe: Globe,
};

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Our Team', href: '/team' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  const { config, categoryId } = useCategoryContext();
  const biz = allBusinessInfo[categoryId];

  return (
    <footer className="bg-gray-950 text-gray-300">
      {/* Main footer */}
      <div className="container-pad py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-lg">
                {config.nav.brand[0]}
              </div>
              <div>
                <div className="font-bold text-white text-sm">{config.nav.brand}</div>
                <div className="text-gray-500 text-xs">{config.nav.tagline}</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              {config.hero.subheadline.split('.')[0]}.
            </p>
            <div className="flex items-center gap-3">
              {biz.socialLinks.map((social) => {
                const Icon = iconMap[social.icon] ?? Globe;
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-white/5 hover:bg-primary flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
                    aria-label={social.platform}
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
              {config.labels.services}
            </h4>
            <ul className="space-y-2">
              {config.booking.primaryOptions.slice(0, 6).map((service) => (
                <li key={service}>
                  <Link href="/services" className="text-sm text-gray-400 hover:text-primary transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Contact Us</h4>
            <ul className="space-y-3">
              <li>
                <a href={`tel:${biz.phone}`} className="flex items-start gap-3 text-sm text-gray-400 hover:text-primary transition-colors">
                  <Phone size={15} className="mt-0.5 shrink-0 text-primary" />
                  {biz.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${biz.email}`} className="flex items-start gap-3 text-sm text-gray-400 hover:text-primary transition-colors">
                  <Mail size={15} className="mt-0.5 shrink-0 text-primary" />
                  {biz.email}
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-gray-400">
                  <MapPin size={15} className="mt-0.5 shrink-0 text-primary" />
                  <span>{biz.address}, {biz.city}</span>
                </div>
              </li>
              <li className="pt-2">
                <a
                  href={getWhatsAppUrl(biz.whatsapp, config.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-whatsapp text-white text-xs font-semibold px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
                >
                  💬 Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="container-pad py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} {biz.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-xs text-gray-600 hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-xs text-gray-600 hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="/admin" className="text-xs text-gray-600 hover:text-primary transition-colors">Admin Panel</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
