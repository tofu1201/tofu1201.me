import { ArrowRight } from 'lucide-react';
import { paths } from '../pages';
import { PROFILE_INFO, PROPOSALS } from '../data/portfolioData';
import { PageLayout, Tags } from './PageLayout';

export function ProposalsSection() {
  return (
    <PageLayout page="proposals">
      {PROPOSALS.length === 0 && (
        <div className="empty">
          <img src="/tofu.svg" alt="" width="114" height="114" />
          <h2>正在收集大家的想法</h2>
          <p>目前還沒有正式提案。你在新竹縣的校園或生活中，最想改變什麼？</p>
          <a className="button" href={paths.contact}>分享想法 <ArrowRight aria-hidden="true" /></a>
        </div>
      )}
      {PROPOSALS.map(({id, date, title, status, category, proposalContent, departmentResponse: reply, tags}) => (
        <article key={id} className="panel proposal">
          <p>{date} · {category} · {status}</p>
          <h2>{title}</h2>
          <p>{proposalContent}</p>
          {reply ? (
            <div className="reply">
              <h3>{reply.department}回覆 {reply.responseDate}</h3>
              <p>{reply.content}</p>
            </div>
          ) : <p>尚無縣府回覆</p>}
          <Tags tags={tags} />
        </article>
      ))}
      <div className="questions">
        <details className="panel">
          <summary>新竹縣兒少代表平常做什麼？</summary>
          <div>我是新竹縣兒少代表{PROFILE_INFO.name}。我會聽取同學的想法，在例會討論兒少權益，也參與跨縣市交流。
            <a className="text-link" href={paths.journey}>查看參與紀錄</a>
          </div>
        </details>
        <details className="panel">
          <summary>怎麼向兒少代表分享意見？</summary>
          <div>你可以<a className="text-link" href={paths.contact}>留言給我</a>，說說遇到的問題和希望的改變。請避免提供同學的姓名或其他個人資料。</div>
        </details>
      </div>
    </PageLayout>
  );
}
