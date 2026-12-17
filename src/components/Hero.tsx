import { ArrowRight, Github, Instagram } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import { pages, paths } from '../pages';
import { Landscape } from './Landscape';
import { Flight } from './Flight';
import { Sticker } from './Sticker';

const shortcuts = [
  ['journey', '我的成長足跡'],
  ['proposals', '提案與縣府回覆'],
  ['projects', '我的開發作品集'],
] as const;

function Lettering() {
  return (
    <svg className="lettering" aria-hidden="true" viewBox="0 0 468 174" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <g id="tofu-letters" fillRule="evenodd">
          <path d="M54 60 32 62C6 64 3 25 29 23l83-8c28-2 31 37 4 39l-21 2 8 74c2 29-40 33-43 4Z"/>
          <path d="M163 52c71-10 83 95 14 103-74 9-84-95-14-103Zm5 33c-22 2-19 40 4 37 21-2 18-40-4-37Z"/>
          <path d="M229 91c-22-1-21-34 0-34 0-33 20-48 49-46 25 2 24 34 3 34-10 0-14 4-14 13h10c21 0 20 32-1 33h-10l-1 44c-1 26-39 26-38-1Z"/>
          <path d="M298 74c-2-25 36-29 38-3l3 36c1 18 24 15 23-3l-3-37c-2-25 36-28 38-3l5 61c1 19-24 29-35 14-19 21-62 16-66-24Z"/>
          <path d="M416 92 411 42c-3-32 49-34 45-2l-9 56c-3 19-30 17-31-4Zm12 24c25 1 24 37-2 36-26-2-24-38 2-36Z"/>
        </g>
      </defs>
      <use href="#tofu-letters" fill="white" stroke="white" strokeWidth="16" transform="translate(0 3)"/>
      <use href="#tofu-letters" fill="currentColor" stroke="currentColor" strokeWidth="6" transform="translate(0 6)"/>
      <use href="#tofu-letters" fill="var(--sun)" stroke="currentColor" strokeWidth="5.8"/>
      <path stroke="#fff9c9" strokeWidth="6.5" fill="none" d="m31 35 31-3m72 51q5-11 17-15m95-27q4-13 18-16m46 48 1 15m61-23 1 10m50-23-1-10q-1-8 5-10"/>
    </svg>
  );
}

export function Hero() {
  return (
    <>
      <section className="sky">
        <Landscape />
        <div className="wrap hero">
          <div className="intro">
            <h1 id="page-title">
              <span className="greeting">嗨，我是
                <svg aria-hidden="true" viewBox="0 0 55 54" fill="var(--sun)" stroke="currentColor" strokeWidth="3">
                  <path d="M9 29Q7-1 17 3q10 2-2 26Zm13 4Q40 5 45 15q5 8-20 22Zm8 10q24-6 21 3-2 7-21 1Z"/>
                </svg>
              </span>
              <span className="sr-only">Tofu！</span>
              <Lettering />
              <span className="byline">{PROFILE_INFO.name} <span lang="en">{PROFILE_INFO.englishName}</span> <span lang="en">{PROFILE_INFO.publicName}</span></span>
            </h1>
            <p className="roles"><span>116 會考生</span><span>新竹縣兒少代表</span><span>程式設計者</span></p>
            <div className="actions">
              <a href={paths.identities} className="button">認識我 <ArrowRight aria-hidden="true" strokeWidth={2.8} /></a>
              <a className="circle" href={PROFILE_INFO.github} aria-label="Tofu 的 GitHub"><Github aria-hidden="true" /></a>
              <a className="circle" href={PROFILE_INFO.instagram} aria-label="Tofu 的 Instagram"><Instagram aria-hidden="true" /></a>
            </div>
          </div>
          <Flight />
        </div>
      </section>
      <nav className="wrap shortcuts" aria-label="探索更多">
        {shortcuts.map(([id, caption]) => (
          <a key={id} className={`shortcut ${id}`} href={paths[id]}>
            <Sticker kind={id} />
            <span><strong>{pages[id]}</strong>{caption}</span>
            <span className="circle"><ArrowRight aria-hidden="true" strokeWidth={2.8} /></span>
          </a>
        ))}
      </nav>
    </>
  );
}
