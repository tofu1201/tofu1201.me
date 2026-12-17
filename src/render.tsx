import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import App from './App';
import { BLOG_POSTS, MILESTONES, PROFILE_INFO } from './data/portfolioData';
import { pageIds, paths, type Page } from './pages';

const { name, englishName, publicName, domain, github, instagram } = PROFILE_INFO;
const origin = `https://${domain}`;
const siteName = `${name} ${publicName}`;
const image = `${origin}/share.png`;
const imageAlt = `${name}（${englishName}，${publicName}）的豆腐吉祥物騎著鉛筆飛行`;
const intro = `${name}（${englishName}，也使用 ${publicName}）是新竹縣兒少代表、程式設計者與 116 會考生。`;

const metadata = {
  home: {
    title: `${name} ${englishName}（${publicName}）｜新竹縣兒少代表`,
    description: `${intro}網站收錄兒少代表參與紀錄、提案進度與程式作品。`,
    type: 'WebPage',
  },
  identities: {
    title: `關於${name}（${englishName}）｜${publicName} 的個人簡介`,
    description: `${intro}自 2026 年 8 月 10 日起擔任兒少代表，關注兒少權益，也用 Python、HTML 和 CSS 開發工具與網站。`,
    type: 'ProfilePage',
  },
  journey: {
    title: `新竹縣兒少代表參與歷程｜${siteName}`,
    description: `${name}擔任新竹縣第四屆兒童及少年諮詢代表的時間軸，收錄民國 115 年例會、跨縣市兒少代表交流及列席兒童及少年福利促進委員會的紀錄。`,
    type: 'CollectionPage',
  },
  proposals: {
    title: `兒少提案與意見交流｜新竹縣兒少代表${name}`,
    description: `新竹縣兒少代表平常做什麼？如何分享校園與生活中的想法？了解${name}的兒少提案進度與聯絡方式。`,
    type: 'WebPage',
  },
  projects: {
    title: `程式作品與 GitHub 專案｜${siteName}`,
    description: `${name}（${publicName}）的網站、Python 自動化工具與 GitHub 公開專案，提供原始碼和作品連結。`,
    type: 'CollectionPage',
  },
  blog: {
    title: `兒少權益與程式學習文章｜${siteName}`,
    description: `${name}（${publicName}）撰寫的兒少權益、程式開發與會考學習筆記。`,
    type: 'CollectionPage',
  },
  contact: {
    title: `聯絡${name}（${publicName}）｜兒少意見與程式交流`,
    description: `透過電子郵件、留言或社群聯絡新竹縣兒少代表${name}（${englishName}），分享兒少議題或討論程式作品。`,
    type: 'ContactPage',
  },
};

const person = {
  '@type': 'Person',
  '@id': `${origin}/#person`,
  name,
  familyName: '陳',
  givenName: '宥輔',
  alternateName: [englishName, publicName, 'Tofu', 'tofu1201', '豆腐'],
  url: origin + paths.identities,
  mainEntityOfPage: { '@id': origin + paths.identities + '#webpage' },
  sameAs: [github, instagram, 'https://tofu1201.tw/'],
  jobTitle: ['新竹縣兒少代表', '程式設計者'],
  knowsAbout: ['兒少權益', '公共參與', 'Python', 'HTML', 'CSS'],
  description: intro,
};

const author = { '@id': person['@id'] };
const site = {
  '@type': 'WebSite', '@id': `${origin}/#website`, url: origin + '/',
  name: siteName, alternateName: ['Tofu', domain], inLanguage: 'zh-TW', publisher: author,
};

function mainEntity(page: Page, url: string) {
  if (page === 'identities' || page === 'home') return author;
  if (page === 'journey') return {
    '@type': 'ItemList',
    name: `${name}的新竹縣兒少代表紀錄`,
    itemListElement: MILESTONES.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${item.date} ${item.title}`,
      description: item.summary,
      url: `${url}#${item.id}`,
    })),
  };
}

function indexable(page: Page) {
  return page !== 'blog' || BLOG_POSTS.length > 0;
}

function Metadata({ page }: { page: Page }) {
  const { title, description, type } = metadata[page];
  const url = origin + paths[page];
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [site, person, {
      '@type': type, '@id': url + '#webpage', name: title, url, description,
      inLanguage: 'zh-TW', isPartOf: { '@id': site['@id'] }, author, about: author,
      mainEntity: mainEntity(page, url),
    }],
  };
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content={name} />
      <meta name="robots" content={indexable(page) ? 'index,follow,max-image-preview:large' : 'noindex,follow'} />
      <link rel="canonical" href={url} />
      <meta property="og:locale" content="zh_TW" />
      <meta property="og:type" content={page === 'identities' ? 'profile' : 'website'} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={imageAlt} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }} />
    </>
  );
}

export function renderPage(template: string, page: Page) {
  return template
    .replace('<!--metadata-->', () => renderToStaticMarkup(<Metadata page={page} />))
    .replace('<!--content-->', () => renderToString(<App page={page} />));
}

export const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pageIds.filter(indexable).map(id => `  <url><loc>${origin}${paths[id]}</loc></url>`).join('\n')}
</urlset>
`;
export const robots = `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${origin}/sitemap.xml
`;
