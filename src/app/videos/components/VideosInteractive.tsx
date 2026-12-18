'use client';

import { useTranslation } from '@/context/LanguageContext';
import CorporateBanner from '@/components/CorporateBanner';
import { videos } from '@/data/videos';

export default function VideosInteractive() {
  const { t } = useTranslation();

  return (
    <>
      <section
        style={{ background: 'var(--color-bg)', paddingTop: '130px', paddingBottom: '96px' }}
      >
        <div className="mx-auto px-6" style={{ maxWidth: '1100px' }}>
          <div className="text-center mb-14" style={{ maxWidth: '640px', margin: '0 auto 56px' }}>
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {videos.map((video) => (
                <div key={video.youtube ?? video.src ?? video.title}>
                  <div
                    className="overflow-hidden"
                    style={{ borderRadius: '20px', aspectRatio: '16 / 9', background: '#000' }}
                  >
                    {video.youtube ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${video.youtube}`}
                        title={video.title}
                        allow="accelerometer; encrypted-media; picture-in-picture"
                        allowFullScreen
                        loading="lazy"
                        className="w-full h-full"
                        style={{ border: 0 }}
                      />
                    ) : (
                      <video
                        src={video.src}
                        controls
                        preload="metadata"
                        className="w-full h-full"
                      />
                    )}
                  </div>
                  <h3
                    className="font-display mt-4"
                    style={{ fontSize: '22px', fontWeight: 400, color: 'var(--color-text)' }}
                  >
                    {video.title}
                  </h3>
                  {video.description && (
                    <p
                      className="text-sm mt-1"
                      style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}
                    >
                      {video.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      <CorporateBanner />
    </>
  );
}
