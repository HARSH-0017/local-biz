'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { useCategoryContext } from '@/hooks/useCategory';
import { cn } from '@/lib/utils';
import { allBusinessInfo } from '@/data';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Team', href: '/team' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const { config, categoryId } = useCategoryContext();
  const [open, setOpen] = useState(false);
  const [scrolled] = useState(false);
  const biz = allBusinessInfo[categoryId];

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled ? 'bg-white/95 backdrop-blur shadow-sm' : 'bg-white border-b border-border'
      )}
    >
      {/* Top bar */}
      <div className="bg-primary text-white text-xs py-1.5 px-4">
        <div className="container-pad flex items-center justify-between">
          <span className="opacity-80">{config.nav.tagline}</span>
          <a href={`tel:${biz.phone}`} className="flex items-center gap-1.5 font-medium hover:opacity-80 transition-opacity">
            <Phone size={12} />
            {biz.phone}
          </a>
        </div>
      </div>

      {/* Main navbar */}
      <nav className="container-pad flex items-center justify-between h-16">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-lg font-display shadow-sm group-hover:scale-105 transition-transform">
            {config.nav.brand[0]}
          </div>
          <div>
            <div className="font-bold text-text text-sm leading-none">{config.nav.brand}</div>
            <div className="text-text-muted text-[10px] leading-none mt-0.5">{config.nav.tagline}</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 rounded-lg text-sm font-medium text-text-muted hover:text-primary hover:bg-surface transition-all duration-150"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/admin" className="ml-2 flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium text-text-muted hover:text-primary border border-border hover:border-primary transition-all">
            Admin <ChevronDown size={12} />
          </Link>
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link href="/contact" className="btn-primary text-sm py-2.5">
            {config.labels.booking}
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 rounded-lg text-text hover:bg-surface transition-colors"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-border bg-white">
          <div className="container-pad py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-text hover:bg-surface hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-border mt-2">
              <Link href="/contact" className="btn-primary w-full justify-center">
                {config.labels.booking}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
