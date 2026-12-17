import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { MILESTONES, PROFILE_INFO } from '../data/portfolioData';
import type { CategoryFilter } from '../types';
import { PageLayout, Tags } from './PageLayout';

const categories = { all: '全部歷程', advocacy: '兒少代表', dev: '程式開發', learning: '學習紀錄' };
const available = (Object.keys(categories) as CategoryFilter[]).filter(
  id => id === 'all' || MILESTONES.some(item => item.category === id)
);

export function JourneyTimeline() {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const entries = MILESTONES.filter(item => filter === 'all' || item.category === filter);

  return (
    <PageLayout page="journey">
      <h2 className="chapter-intro">{PROFILE_INFO.name}的<span>新竹縣兒少代表紀錄</span></h2>
      {available.length > 2 && (
        <div className="filters" role="group" aria-label="歷程分類">
          {available.map(id => (
            <button key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {categories[id]}
            </button>
          ))}
        </div>
      )}
      <ol className="timeline">
        {entries.map(item => (
          <li key={item.id} id={item.id}>
            <details className="panel">
              <summary>
                <time dateTime={item.date}>{item.date.split('-').join('.')}</time>
                <span>{item.title}</span>
                <ChevronDown aria-hidden="true" />
              </summary>
              <div>
                <p>{item.summary}</p>
                <Tags tags={item.tags} />
              </div>
            </details>
          </li>
        ))}
      </ol>
    </PageLayout>
  );
}
