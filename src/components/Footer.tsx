import { useRef } from 'react';
import { ArrowUp, BookOpen, Github, Instagram, Mail, X } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

function Glossary() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <BookOpen size={18} aria-hidden="true" />名詞說明
      </button>
      <dialog className="glossary" ref={dialog} aria-labelledby="glossary-title">
        <div>
          <h2 id="glossary-title">名詞說明</h2>
          <button type="button" aria-label="關閉名詞說明" onClick={() => dialog.current?.close()}>
            <X aria-hidden="true" />
          </button>
        </div>
        <dl>
          <dt>兒少代表</dt>
          <dd>兒童及少年諮詢代表。把同齡朋友的想法帶到會議上，和政府討論兒少權益。</dd>
          <dt>兒促會</dt>
          <dd>兒童及少年福利促進委員會。委員會討論如何照顧兒童和少年的生活與福利。</dd>
          <dt>116 會考生</dt>
          <dd>參加民國 116 年（西元 2027 年）國中教育會考的學生。</dd>
          <dt lang="en">GitHub</dt>
          <dd>存放、分享程式碼，也能和別人一起開發軟體的網站。</dd>
          <dt lang="en">Python</dt>
          <dd>一種程式語言，可以用來寫工具，讓電腦自動處理重複的工作。</dd>
          <dt lang="en">HTML</dt>
          <dd>超文字標記語言（<span lang="en">HyperText Markup Language</span>），用來標出網頁的標題、段落和連結。</dd>
          <dt lang="en">CSS</dt>
          <dd>階層式樣式表（<span lang="en">Cascading Style Sheets</span>），用來設定網頁的顏色、字型與排版。</dd>
        </dl>
      </dialog>
    </>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <span>© {new Date().getFullYear()} Tofu</span>
        <div className="social">
          <a href={PROFILE_INFO.github} aria-label="Tofu 的 GitHub"><Github aria-hidden="true" /></a>
          <a href={PROFILE_INFO.instagram} aria-label="Tofu 的 Instagram"><Instagram aria-hidden="true" /></a>
          <a href={`mailto:${PROFILE_INFO.email}`} aria-label={`寄信給 ${PROFILE_INFO.email}`}><Mail aria-hidden="true" /></a>
        </div>
        <div className="footer-tools">
          <Glossary />
          <button onClick={() => {
            document.querySelector<HTMLElement>('.brand')?.focus({ preventScroll: true });
            window.scrollTo(0, 0);
          }}>回頂端 <ArrowUp size={18} aria-hidden="true" /></button>
        </div>
      </div>
    </footer>
  );
}
