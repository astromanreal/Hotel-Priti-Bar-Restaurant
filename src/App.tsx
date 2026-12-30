import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PAGE_SEO, type PageId } from './data/venueConfig';
import { AboutReviewsPage } from './pages/AboutReviewsPage';
import { ContactLocationPage } from './pages/ContactLocationPage';
import { GalleryOwnerPage } from './pages/GalleryOwnerPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';

const VALID_PAGES: PageId[] = ['home', 'menu', 'gallery', 'about', 'contact'];
const THEME_STORAGE_KEY = 'hotel-priti-theme';

function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace('#', '').toLowerCase();
  if (VALID_PAGES.includes(raw as PageId)) {
    return raw as PageId;
  }
  return 'home';
}

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light') return false;
    if (saved === 'dark') return true;
  } catch {
    // Ignore storage access errors
  }
  return true; // Default to warm deep charcoal Dark Mode for restaurant & bar ambiance
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getPageFromHash);
  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors
    }
  }, [isDark]);

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const seo = PAGE_SEO[activePage];
    document.title = seo.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', seo.description);
    }
  }, [activePage]);

  const navigate = useCallback((page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#fcf9f4] text-[#241e1a] dark:bg-[#151210] dark:text-[#f3ece1] theme-transition">
      <Header
        activePage={activePage}
        onNavigate={navigate}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1 w-full">
        {activePage === 'home' && <HomePage onNavigate={navigate} />}
        {activePage === 'menu' && <MenuPage />}
        {activePage === 'gallery' && <GalleryOwnerPage onNavigate={navigate} />}
        {activePage === 'about' && <AboutReviewsPage onNavigate={navigate} />}
        {activePage === 'contact' && <ContactLocationPage />}
      </main>

      <Footer activePage={activePage} onNavigate={navigate} />
    </div>
  );
}
