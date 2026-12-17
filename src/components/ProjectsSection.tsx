import { useEffect, useState } from 'react';
import { ArrowUpRight, GitFork, Github, RefreshCw, Star } from 'lucide-react';
import { PROFILE_INFO, PROJECTS } from '../data/portfolioData';
import type { ProjectItem } from '../types';
import { PageLayout, Tags } from './PageLayout';

interface GitHubRepository {
  id: number;
  name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  archived: boolean;
}

function toProject(repo: GitHubRepository): ProjectItem {
  const tags = [repo.language, ...(repo.topics ?? [])].filter((tag): tag is string => !!tag);
  return {
    id: `github-${repo.id}`,
    title: repo.name,
    description: repo.description ?? undefined,
    tags: [...new Set(tags)],
    archived: repo.archived,
    updated: new Date(repo.updated_at).toLocaleDateString('zh-TW'),
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    demoUrl: repo.homepage && /^https?:\/\//i.test(repo.homepage) ? repo.homepage : undefined,
    githubUrl: repo.html_url,
  };
}

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="panel project-card">
      <div className="window-bar">
        <span className="dots" aria-hidden="true" />
        {project.archived && <span>已封存</span>}
        {project.stars !== undefined && (
          <span className="metrics">
            <Star size={17} aria-hidden="true" /><span className="sr-only">星號</span>{project.stars}
            <GitFork className="ml-2" size={17} aria-hidden="true" /><span className="sr-only">分支</span>{project.forks}
          </span>
        )}
      </div>
      <h2>{project.title}</h2>
      {project.description && <p dir="auto">{project.description}</p>}
      <Tags tags={project.tags} />
      {project.updated && <p className="updated">更新於 {project.updated}</p>}
      <div className="links">
        {project.githubUrl && (
          <a href={project.githubUrl} className="text-link">
            <Github aria-hidden="true" size={19} />原始碼<span className="sr-only">（{project.title}）</span>
          </a>
        )}
        {project.demoUrl && (
          <a href={project.demoUrl} className="text-link">
            開啟網站<span className="sr-only">（{project.title}）</span><ArrowUpRight aria-hidden="true" size={19} />
          </a>
        )}
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [projects, setProjects] = useState<ProjectItem[]>(PROJECTS);
  const [status, setStatus] = useState<'loading' | 'online' | 'offline'>('loading');
  const [attempt, setAttempt] = useState(0);
  const loading = status === 'loading';

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);
    let active = true;

    async function sync() {
      try {
        const response = await fetch(
          'https://api.github.com/users/tofu1201/repos?sort=updated&direction=desc&per_page=100',
          { headers: { Accept: 'application/vnd.github+json' }, signal: controller.signal }
        );
        if (!response.ok) throw new Error('GitHub unavailable');
        const repos: GitHubRepository[] = await response.json();
        if (active) {
          setProjects(repos.map(toProject));
          setStatus('online');
        }
      } catch {
        if (active) {
          setProjects(PROJECTS);
          setStatus('offline');
        }
      } finally {
        window.clearTimeout(timeout);
      }
    }
    void sync();
    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);

  return (
    <PageLayout page="projects">
      <div className="project-tools">
        <a className="text-link" href={PROFILE_INFO.github}><Github size={22} aria-hidden="true" />@tofu1201</a>
        <span role="status">
          {loading ? '同步中…' : status === 'offline' ? 'GitHub 連線失敗，顯示備用作品。' : `${projects.length} 個公開專案`}
        </span>
        <button className="text-link" aria-disabled={loading} onClick={() => {
          if (loading) return;
          setStatus('loading');
          setAttempt(n => n + 1);
        }}>
          <RefreshCw className={loading ? 'syncing' : ''} size={18} aria-hidden="true" />重新同步
        </button>
      </div>
      <div className="card-grid" aria-busy={loading}>
        {projects.map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
    </PageLayout>
  );
}
