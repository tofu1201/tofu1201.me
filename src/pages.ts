export const pages = {
  home: '首頁',
  identities: '關於我',
  journey: '個人歷程',
  proposals: '兒少提案',
  projects: '程式作品',
  blog: '專題文章',
  contact: '聯絡我',
};

export type Page = keyof typeof pages;

export const paths: Record<Page, string> = {
  home: '/',
  identities: '/about/',
  journey: '/journey/',
  proposals: '/proposals/',
  projects: '/projects/',
  blog: '/blog/',
  contact: '/contact/',
};

export const pageIds = Object.keys(pages) as Page[];

export function pageFromPath(pathname: string) {
  const path = pathname.replace(/\/index\.html$/, '/').replace(/\/?$/, '/');
  return pageIds.find(id => paths[id] === path);
}
