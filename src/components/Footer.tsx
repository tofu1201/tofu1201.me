import { ArrowUp, Github, Instagram, Mail } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

export function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <span>© {new Date().getFullYear()} Tofu</span>
        <div className="social">
          <a href={PROFILE_INFO.github} aria-label="Tofu 的 GitHub"><Github aria-hidden="true" /></a>
          <a href={PROFILE_INFO.instagram} aria-label="Tofu 的 Instagram"><Instagram aria-hidden="true" /></a>
          <a href={`mailto:${PROFILE_INFO.email}`} aria-label={`寄信給 ${PROFILE_INFO.email}`}><Mail aria-hidden="true" /></a>
        </div>
        <button className="to-top" onClick={() => {
          document.querySelector<HTMLElement>('.brand')?.focus({ preventScroll: true });
          window.scrollTo(0, 0);
        }}>回頂端 <ArrowUp size={18} aria-hidden="true" /></button>
      </div>
    </footer>
  );
}
