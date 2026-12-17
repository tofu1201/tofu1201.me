export type CategoryFilter = 'all' | 'advocacy' | 'dev' | 'learning';

export interface Milestone {
  id: string;
  date: string;
  title: string;
  category: Exclude<CategoryFilter, 'all'>;
  summary: string;
  tags: string[];
}

export interface ProposalItem {
  id: string;
  date: string;
  title: string;
  category: string;
  status: '研擬中' | '已提案' | '列管追蹤中' | '縣府研採';
  proposalContent: string;
  departmentResponse?: {
    department: string;
    responseDate?: string;
    content: string;
  };
  tags: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: '兒少權益' | '技術開發' | '學習與隨筆';
  tags: string[];
  featured?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  description?: string;
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  archived?: boolean;
  stars?: number;
  forks?: number;
  updated?: string;
}
