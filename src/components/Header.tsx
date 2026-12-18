'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import Image from 'next/image';
import { useTranslation } from '@/context/LanguageContext';
import Icon from '@/components/ui/AppIcon';

const WHATSAPP_BOOKING =
  'https://wa.me/50766122773?text=' +
  encodeURIComponent('Hola, quisiera agendar una cita con la Dra. Ana Laura Díaz');

export default function Header() {
  const pathname = usePathname();
  const { t, lang, setLang } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '/iv-therapy-services', labelKey: 'nav.iv' },
    { href: '/charlas-para-empresas', labelKey: 'nav.corporate' },
    { href: '/videos', labelKey: 'nav.videos' },
    { href: '/med-tech-startup', labelKey: 'nav.medtech' },
  ];

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: 'rgba(255,253,245,0.88)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
        }}
      >
        <div className="mx-auto" style={{ maxWidth: '1100px' }}>
          <div className="flex items-center justify-between px-6 pt-3 pb-1">
            {/* Logo */}
            <div className="flex flex-col min-w-0 flex-shrink">
              <Link href="/iv-therapy-services">
                <Image
                  src="/assets/images/app_logo.svg"
                  alt="Dra. Ana Laura Díaz Poveda"
                  width={430}
                  height={80}
                  unoptimized
                  priority
                  style={{ width: '100%', height: 'auto', maxWidth: '320px' }}
                />
              </Link>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? 'text-text-main active'
                      : 'text-muted hover:text-text-main'
                  }`}
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {t(link.labelKey)}
                </Link>
              ))}
            </nav>

            {/* Right: CTA */}
            <div className="hidden md:flex items-center gap-3">
              {/* Language toggle */}
              <button
                onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
                className="text-sm font-medium px-3 py-1.5 rounded-full transition-all"
                style={{
                  border: '1.5px solid rgba(0,0,0,0.12)',
                  color: 'var(--color-muted)',
                  fontFamily: 'var(--font-body)',
                  letterSpacing: '0.05em',
                }}
              >
                {lang === 'es' ? 'EN' : 'ES'}
              </button>

              {/* Book CTA */}
              <a
                href={WHATSAPP_BOOKING}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 text-sm font-semibold text-white transition-all"
                style={{
                  background: 'var(--color-accent)',
                  borderRadius: 'var(--radius-pill)',
                  fontFamily: 'var(--font-body)',
                  letterSpacing: '0.02em',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.02)';
                  (e.currentTarget as HTMLAnchorElement).style.background = '#d4926a';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1)';
                  (e.currentTarget as HTMLAnchorElement).style.background = 'var(--color-accent)';
                }}
              >
                {t('nav.book')}
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 rounded-btn"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              style={{ color: 'var(--color-text)' }}
            >
              <Icon name={mobileOpen ? 'XMarkIcon' : 'Bars3Icon'} size={22} variant="outline" />
            </button>
          </div>
          {/* end main flex row */}
        </div>
        {/* end maxWidth wrapper */}

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-4"
            style={{ borderTop: '1px solid rgba(0,0,0,0.06)' }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-base font-medium py-2 ${
                  pathname === link.href ? 'text-text-main' : 'text-muted'
                }`}
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {t(link.labelKey)}
              </Link>
            ))}

            {/* Mobile language toggle */}
            <button
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              className="text-sm font-medium py-2"
              style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}
            >
              {lang === 'es' ? '🌐 English' : '🌐 Español'}
            </button>

            {/* Mobile book */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={WHATSAPP_BOOKING}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex-1 py-2.5 text-sm font-semibold text-white text-center"
                style={{
                  background: 'var(--color-accent)',
                  borderRadius: 'var(--radius-pill)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {t('nav.book')}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
