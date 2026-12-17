import { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IdentitySection } from './components/IdentitySection';
import { JourneyTimeline } from './components/JourneyTimeline';
import { ProposalsSection } from './components/ProposalsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { StaticBlog } from './components/StaticBlog';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import type { Page } from './pages';

const views = {
  home: Hero, identities: IdentitySection, journey: JourneyTimeline,
  proposals: ProposalsSection, projects: ProjectsSection, blog: StaticBlog, contact: ContactSection,
};

function motionEnabled(reducedMotion: MediaQueryList) {
  try {
    const saved = localStorage.getItem('tofu-motion');
    if (saved === 'off') return false;
  } catch { /* Storage may be unavailable in private browsing. */ }
  return !reducedMotion.matches;
}

export default function App({ page }: { page: Page }) {
  const [moving, setMoving] = useState(false);
  const main = useRef<HTMLElement>(null);
  const View = views[page];

  function toggleMotion(enabled: boolean) {
    setMoving(enabled);
    try {
      localStorage.setItem('tofu-motion', enabled ? 'on' : 'off');
    } catch { /* The setting still applies to this visit. */ }
  }

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onPreference = () => setMoving(motionEnabled(reducedMotion));
    onPreference();
    reducedMotion.addEventListener('change', onPreference);
    if (!location.hash && document.referrer.startsWith(location.origin + '/')) {
      main.current?.focus({ preventScroll: true });
    }
    return () => reducedMotion.removeEventListener('change', onPreference);
  }, []);

  return (
    <div className="site" data-motion={moving ? 'on' : 'off'}>
      <a className="skip" href="#main" onClick={event => {
        event.preventDefault();
        main.current?.focus();
      }}>跳到主要內容</a>
      <Navbar page={page} moving={moving} onToggle={() => toggleMotion(!moving)} />
      <main id="main" ref={main} tabIndex={-1} aria-labelledby="page-title">
        <View key={page} />
      </main>
      <Footer />
    </div>
  );
}
