import type { ReactNode } from 'react';
import { Page, pages } from '../pages';
import { Sticker } from './Sticker';

export function PageLayout({ page, children }: { page: Exclude<Page, 'home'>; children: ReactNode }) {
  return (
    <section className={`chapter ${page}`}>
      <div className="page-heading">
        <Sticker kind={page} />
        <h1 id="page-title">{pages[page]}</h1>
      </div>
      <div className="wrap content">{children}</div>
    </section>
  );
}

export function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="tags">
      {tags.map(tag => <li key={tag}>{tag}</li>)}
    </ul>
  );
}
