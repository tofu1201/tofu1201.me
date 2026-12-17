import { useState, type FormEvent } from 'react';
import { Check, Copy, Github, Instagram, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import { PageLayout } from './PageLayout';

const { domain, email, location, github, instagram } = PROFILE_INFO;

function ContactInfo() {
  const [copyStatus, setCopyStatus] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(domain);
      setCopyStatus('已複製網址');
    } catch {
      setCopyStatus('無法自動複製，請選取網址手動複製。');
    }
  }
  return (
    <div className="contact-info">
      <h2>和我聊聊</h2>
      <p><MapPin aria-hidden="true" />{location}</p>
      <a href={`mailto:${email}`}><Mail aria-hidden="true" />{email}</a>
      <a href={github}><Github aria-hidden="true" />GitHub</a>
      <a href={instagram}><Instagram aria-hidden="true" />Instagram</a>
      <div>
        <span>{domain}</span>
        <button className="circle" aria-label={`複製網址 ${domain}`} onClick={copy}>
          {copyStatus === '已複製網址' ? <Check aria-hidden="true" /> : <Copy size={19} aria-hidden="true" />}
        </button>
      </div>
      <span role="status">{copyStatus}</span>
    </div>
  );
}

const fields = [
  { id: 'name', label: '姓名或暱稱', placeholder: '', limit: 80 },
  { id: 'email', label: '電子郵件', placeholder: 'name@example.com', limit: 254 },
  { id: 'message', label: '留言內容', placeholder: '', limit: 1000 },
] as const;

type Errors = Partial<Record<typeof fields[number]['id'], string>>;

function MessageForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const sending = status === 'sending';

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors: Errors = {};
    for (const { id, label } of fields) {
      if (!String(data.get(id) ?? '').trim()) nextErrors[id] = `請填寫${label}。`;
      else if (id === 'email' && !form.querySelector<HTMLInputElement>('#email')?.validity.valid) {
        nextErrors.email = '請輸入有效的電子郵件，例如 name@example.com。';
      }
    }
    setErrors(nextErrors);
    const invalid = fields.find(({ id }) => nextErrors[id]);
    if (invalid) {
      setStatus('idle');
      form.querySelector<HTMLElement>(`#${invalid.id}`)?.focus();
      return;
    }

    setStatus('sending');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: controller.signal,
      });
      if (!response.ok || (await response.json()).success !== true) throw new Error('Delivery failed');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    } finally {
      window.clearTimeout(timeout);
    }
  }

  return (
    <form method="post" action="/api/contact" className="panel message-form" noValidate onSubmit={submit}>
      <h2>寫封留言</h2>
      {fields.map(({ id, label, placeholder, limit }) => {
        const props = {
          id, name: id, required: true, readOnly: sending, maxLength: limit, placeholder,
          'aria-invalid': !!errors[id], 'aria-describedby': errors[id] ? `${id}-error ${id}-hint` : `${id}-hint`,
          onChange: () => {
            if (errors[id]) setErrors({ ...errors, [id]: undefined });
            if (!sending) setStatus('idle');
          },
        };
        return (
          <div key={id}>
            <div className="field-label">
              <label htmlFor={id}>{label} <span>必填</span></label>
              <small id={`${id}-hint`}>{id === 'email' ? '請填可收信的信箱' : `最多 ${limit.toLocaleString('zh-TW')} 字`}</small>
            </div>
            {id === 'message' ? <textarea {...props} rows={4} /> :
              <input {...props} type={id === 'email' ? 'email' : 'text'} autoComplete={id} />}
            {errors[id] && <p className="error" id={`${id}-error`}>{errors[id]}</p>}
          </div>
        );
      })}
      <button className="button" type="submit" aria-disabled={sending}>
        <Send size={21} aria-hidden="true" />{sending ? '傳送中…' : '送出留言'}
      </button>
      <p role="status">{status === 'sent' && '留言已送出，謝謝你！'}</p>
      <p className="error" role="alert">
        {status === 'failed' && <>尚未確認送達，請稍後再試或<a href={`mailto:${email}`}>直接寄信給我</a>。</>}
      </p>
    </form>
  );
}

export function ContactSection() {
  return (
    <PageLayout page="contact">
      <div className="contact-grid">
        <ContactInfo />
        <MessageForm />
      </div>
    </PageLayout>
  );
}
