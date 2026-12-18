import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { LanguageProvider } from '@/context/LanguageContext';
import VideosInteractive from './components/VideosInteractive';

export const metadata: Metadata = {
  title: 'Videos · Dra. Ana Laura Díaz',
  description: 'Videos educativos de salud explicados con claridad.',
};

export default function VideosPage() {
  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col" style={{ background: 'var(--color-bg)' }}>
        <Header />
        <main className="flex-1">
          <VideosInteractive />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
