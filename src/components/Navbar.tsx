import { useRef, useState } from 'react';
import { Mail, Menu, Pause, Play, X } from 'lucide-react';
import { Page, pages, paths } from '../pages';

interface NavbarProps {
  page: Page;
  moving: boolean;
  onToggle: () => void;
}

export function Navbar({ page, moving, onToggle }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const motionLabel = moving ? '暫停動畫' : '播放動畫';
  const MotionIcon = moving ? Pause : Play;
  const close = () => setOpen(false);

  function follow(id: Page) {
    close();
    if (id === page) {
      window.scrollTo(0, 0);
      document.getElementById('main')?.focus({ preventScroll: true });
    }
  }

  return (
    <header className="topbar" onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) close();
    }} onKeyDown={e => {
      if (e.key === 'Escape' && open) {
        close();
        toggle.current?.focus();
      }
    }}>
      <div className="wrap toolbar">
        <a className="brand" href={paths.home} aria-label="Tofu 首頁" onClick={() => follow('home')}>
          <img src="/tofu.svg" alt="" width="51" height="51" />Tofu
        </a>
        <button ref={toggle} className="menu-toggle circle" aria-controls="navigation" aria-expanded={open}
          aria-label={open ? '關閉選單' : '開啟選單'} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="navigation" aria-label="主選單" data-open={open}>
          {(Object.keys(pages) as Page[]).map(id => (
            <a href={paths[id]} key={id} className={id === 'contact' ? 'contact-link' : undefined}
              aria-current={page === id ? 'page' : undefined} onClick={() => follow(id)}>
              {id === 'contact' && <Mail aria-hidden="true" size={20} strokeWidth={2.5} />}
              {pages[id]}
            </a>
          ))}
        </nav>
        <button className="circle motion" aria-label={motionLabel} title={motionLabel} onClick={onToggle}>
          <MotionIcon aria-hidden="true" size={19} fill="currentColor" />
        </button>
      </div>
    </header>
  );
}
