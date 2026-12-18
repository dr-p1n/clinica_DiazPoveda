'use client';

import CorporateBanner from '@/components/CorporateBanner';
import { useTranslation } from '@/context/LanguageContext';
import { videos } from '@/data/videos';

export default function VideosInteractive() {
  const { t } = useTranslation();

  return (
    <>
      <section
        style={{ background: 'var(--color-bg)', paddingTop: '130px', paddingBottom: '96px' }}
      >
        <div className="mx-auto px-6" style={{ maxWidth: '760px' }}>
          <div className="text-center mb-14">
            <h1
              className="font-display mb-5"
              style={{
                fontSize: 'clamp(36px, 6vw, 64px)',
                fontWeight: 300,
                color: 'var(--color-text)',
                lineHeight: 1.1,
              }}
            >
              {t('videos.title')}
            </h1>
            <p
              className="text-lg leading-relaxed"
              style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}
            >
              {t('videos.subtitle')}
            </p>
          </div>

          {videos.length === 0 ? (
            <p
              className="text-center text-base"
              style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}
            >
              {t('videos.empty')}
            </p>
          ) : (
            <div className="flex flex-col gap-12">
              {videos.map((video) => (
                <a
                  key={video.youtube}
                  href={`https://www.youtube.com/watch?v=${video.youtube}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                  style={{ textDecoration: 'none' }}
                  aria-label={video.title}
                >
                  <div
                    className="relative overflow-hidden"
                    style={{ borderRadius: '20px', aspectRatio: '16 / 9', background: '#1a1a1a' }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        video.cover ?? `https://i.ytimg.com/vi/${video.youtube}/maxresdefault.jpg`
                      }
                      alt={video.title}
                      loading="lazy"
                      className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                      style={{ objectFit: 'cover' }}
                    />
                    <span
                      className="absolute inset-0 flex items-center justify-center"
                      style={{ background: 'rgba(0,0,0,0.12)' }}
                    >
                      <span
                        className="flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                        style={{
                          width: '76px',
                          height: '76px',
                          borderRadius: '50%',
                          background: 'var(--color-accent)',
                          boxShadow: '0 8px 28px rgba(0,0,0,0.25)',
                        }}
                      >
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="#fff" aria-hidden>
                          <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                        </svg>
                      </span>
                    </span>
                  </div>
                  <h3
                    className="font-display mt-4"
                    style={{ fontSize: '22px', fontWeight: 400, color: 'var(--color-text)' }}
                  >
                    {video.title}
                  </h3>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
      <CorporateBanner />
    </>
  );
}
