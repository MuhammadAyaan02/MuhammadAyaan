import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroUI from './components/HeroUI';
import Projects from './components/Projects';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { isInternalHashLink, scrollToHash } from './lib/smoothScroll';
import { useSectionReveals } from './lib/portfolioMotion';

function App() {
  const mainRef = useSectionReveals();

  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    const initialHash = window.location.hash;
    const initialFrame = requestAnimationFrame(() => {
      if (initialHash) scrollToHash(initialHash, { immediate: true });
    });

    const handleInternalNavigation = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
      if (!anchor || !isInternalHashLink(anchor)) return;
      event.preventDefault();
      scrollToHash(anchor.hash, { updateHistory: true, focusTarget: event.detail === 0 });
    };

    const handleHistoryNavigation = () => {
      if (window.location.hash) scrollToHash(window.location.hash);
      else scrollToHash('#main-content');
    };

    document.addEventListener('click', handleInternalNavigation);
    window.addEventListener('popstate', handleHistoryNavigation);
    window.addEventListener('hashchange', handleHistoryNavigation);

    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
      cancelAnimationFrame(initialFrame);
      document.removeEventListener('click', handleInternalNavigation);
      window.removeEventListener('popstate', handleHistoryNavigation);
      window.removeEventListener('hashchange', handleHistoryNavigation);
    };
  }, []);

  return (
    <div className="min-h-screen bg-dark text-white">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" ref={mainRef}>
        <HeroUI />
        <About />
        <div className="portfolio-body">
          <Projects />
          <Services />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
