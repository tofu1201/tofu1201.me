import type { Milestone, BlogPost, ProjectItem, ProposalItem } from '../types';

export const PROFILE_INFO = {
  name: '陳宥輔',
  englishName: 'Yufu Chen',
  publicName: 'Tofu Chen',
  domain: 'tofu1201.me',
  email: 'tofu@tofu1201.tw',
  github: 'https://github.com/tofu1201',
  instagram: 'https://instagram.com/tofu1201_tw',
  location: '台灣新竹縣',
};

export const IDENTITIES = [
  {
    kind: 'proposals',
    title: '新竹縣兒少代表',
    description: '從 2026 年 8 月 10 日起，我在新竹縣擔任兒少代表，把同學們關心的事帶進會議。',
    link: 'journey',
  },
  {
    kind: 'projects',
    title: '程式設計者',
    description: '我用 Python 寫工具整理檔案，也用 HTML、CSS 做網站，讓更多人能輕鬆使用。',
    link: 'projects',
  },
  {
    kind: 'blog',
    title: '116 會考生',
    description: '九年級的我正在準備國中會考。除了安排複習進度，我也為寫程式留點時間。',
    link: 'blog',
  },
] as const;

function meeting(id: string, date: string, number: number): Milestone {
  const year = Number(date.slice(0, 4)) - 1911;
  const title = `${year} 年第 ${number} 次例會`;
  return {
    id, date, title,
    category: 'advocacy',
    summary: `參與新竹縣第四屆兒童及少年諮詢代表 ${title}。`,
    tags: ['兒少代表', '公共參與'],
  };
}

export const MILESTONES: Milestone[] = [
  {
    id: 'm1',
    date: '2026-08-10',
    title: '正式上任新竹縣兒少代表',
    category: 'advocacy',
    summary: '開始參與新竹縣兒少公共事務，關注在地學生的權益。',
    tags: ['新竹縣', '兒少權益'],
  },
  meeting('m2', '2026-09-18', 5),
  {
    id: 'm3',
    date: '2026-09-20',
    title: '桃園、新竹縣市兒少代表交流',
    category: 'advocacy',
    summary: '和來自桃園市、新竹縣及新竹市的兒少代表分享參與公共事務的經驗。',
    tags: ['桃園市', '新竹縣', '新竹市'],
  },
  meeting('m4', '2026-11-20', 6),
  meeting('m5', '2026-12-07', 7),
  {
    id: 'm7',
    date: '2026-12-07',
    title: '兒促會兒少代表會前討論會議（會前會）',
    category: 'advocacy',
    summary: '參與新竹縣兒童及少年福利促進委員會（兒促會）的兒少代表會前討論。',
    tags: ['兒少代表', '兒促會', '會前會'],
  },
  {
    id: 'm6',
    date: '2026-12-18',
    title: '列席新竹縣 115 年第 2 次兒童及少年福利促進委員會會議',
    category: 'advocacy',
    summary: '以新竹縣兒少代表身分列席兒童及少年福利促進委員會。',
    tags: ['兒少代表', '兒少福利', '列席'],
  },
];

export const PROPOSALS: ProposalItem[] = [];
export const BLOG_POSTS: BlogPost[] = [];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'p1',
    title: 'tofu1201.me',
    description: '用手繪豆腐動畫串起我的學習歷程、兒少提案與程式作品。',
    tags: ['React', 'TypeScript', 'CSS'],
    demoUrl: 'https://tofu1201.me',
    githubUrl: 'https://github.com/tofu1201/tofu1201.me',
  },
  {
    id: 'p2',
    title: 'Python 自動化小工具',
    description: '用 Python 腳本整理檔案和處理資料。',
    tags: ['Python', '自動化'],
  },
];
