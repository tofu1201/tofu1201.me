import { ArrowRight, ChevronDown } from 'lucide-react';
import { paths } from '../pages';
import { BLOG_POSTS } from '../data/portfolioData';
import { PageLayout, Tags } from './PageLayout';

export function StaticBlog() {
  return (
    <PageLayout page="blog">
      {BLOG_POSTS.length === 0 && (
        <div className="empty">
          <img src="/tofu.svg" alt="" width="114" height="114" />
          <h2>文章準備中</h2>
          <p>這裡將收錄兒少權益、程式開發和會考筆記。</p>
          <a className="button" href={paths.journey}>看看我的歷程 <ArrowRight aria-hidden="true" /></a>
        </div>
      )}
      {BLOG_POSTS.map(post => (
        <details key={post.id} className="panel post">
          <summary>
            <span>{post.date} · {post.category} · {post.readTime}<strong>{post.title}</strong>{post.excerpt}</span>
            <ChevronDown aria-hidden="true" />
          </summary>
          <div>
            <p>{post.content}</p>
            <Tags tags={post.tags} />
          </div>
        </details>
      ))}
    </PageLayout>
  );
}
