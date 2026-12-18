'use client';

import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import { useTranslation } from '@/context/LanguageContext';

export default function CorporateBanner() {
  const { t } = useTranslation();

  return (
    <section style={{ background: 'var(--color-primary)', padding: '56px 0' }}>
      <div className="mx-auto px-6 text-center" style={{ maxWidth: '720px' }}>
        <p
          className="font-display mb-6"
          style={{
            fontSize: 'clamp(22px, 3.5vw, 32px)',
            fontWeight: 300,
            color: 'var(--color-text)',
            lineHeight: 1.25,
          }}
        >
          {t('corporate_banner.text')}
        </p>
        <Link
          href="/charlas-para-empresas#paquetes"
          className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-semibold text-white transition-all"
          style={{
            background: 'var(--color-accent)',
            borderRadius: 'var(--radius-pill)',
            fontFamily: 'var(--font-body)',
            textDecoration: 'none',
          }}
        >
          {t('iv_hero.cta_corporate')}
          <Icon name="BuildingOfficeIcon" size={18} variant="outline" />
        </Link>
      </div>
    </section>
  );
}
