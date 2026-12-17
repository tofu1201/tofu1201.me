import { ArrowRight } from 'lucide-react';
import { IDENTITIES, PROFILE_INFO } from '../data/portfolioData';
import { pages, paths } from '../pages';
import { PageLayout } from './PageLayout';
import { Sticker } from './Sticker';

export function IdentitySection() {
  return (
    <PageLayout page="identities">
      <p className="chapter-intro">我是{PROFILE_INFO.name}（<span lang="en">{PROFILE_INFO.englishName}</span>），在網路上用 <span lang="en">{PROFILE_INFO.publicName}</span> 這個名字。</p>
      <div className="card-grid">
        {IDENTITIES.map(({ title, kind, description, link }) => (
          <article className={`panel profile-card ${kind}`} key={title}>
            <div className="profile-image"><Sticker kind={kind} /></div>
            <h2>{title}</h2>
            <p>{description}</p>
            <a className="text-link" href={paths[link]}>{pages[link]} <ArrowRight aria-hidden="true" size={19} /></a>
          </article>
        ))}
      </div>
    </PageLayout>
  );
}
