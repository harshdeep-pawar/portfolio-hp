import { useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { Modal } from './Common';
import { profile, tools } from '@/data/profile';

function reply(text: string) {
  const q = text.toLowerCase();
  if (/resume|cv/.test(q))
    return (
      <>
        You can{' '}
        <a href="/resume.pdf" download>
          download Harshdeep’s resume
        </a>
        .
      </>
    );
  if (/intern|experience|codaphics/.test(q))
    return (
      <>
        Harshdeep completed a six-month web development internship at Codaphics Private Limited.{' '}
        <a href="/#experience">See contributions</a>.
      </>
    );
  if (/project|built|work|portfolio/.test(q))
    return (
      <>
        Explore the perfume store, freelance clothing site, PromptPortal and earlier projects in{' '}
        <a href="/projects">Selected Work</a>.
      </>
    );
  if (/skill|tech|know|stack|language/.test(q))
    return (
      <>
        His toolkit includes {tools.join(', ')}, C++ and Python. <a href="/#skills">More skills</a>.
      </>
    );
  if (/contact|reach|email|hire|connect/.test(q))
    return (
      <>
        Email <a href={'mailto:' + profile.email}>{profile.email}</a> or visit his{' '}
        <a href={profile.linkedin} rel="noreferrer" target="_blank">
          LinkedIn
        </a>{' '}
        and{' '}
        <a href={profile.github} rel="noreferrer" target="_blank">
          GitHub
        </a>
        .
      </>
    );
  if (/who|where|based|location|live|education|harshdeep/.test(q))
    return (
      <>
        Harshdeep Pawar is a software engineer and full stack developer based in {profile.location}. He
        studies Computer Science Engineering at CDGI. <a href="/#about">About Harshdeep</a>.
      </>
    );
  return (
    <>
      Hi! I can answer questions about Harshdeep’s projects, skills, internship, education, resume or
      contact details.
    </>
  );
}

export default function Chatbot({ open, close }: { open: boolean; close: () => void }) {
  const [history, setHistory] = useState<string[]>([]);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (open) {
      input.current.focus();
      log.current.scrollTop = log.current.scrollHeight;
    }
  }, [history, open]);
  if (!open) return null;
  function ask(text: string) {
    if (!text.trim()) return;
    setHistory((previous) => [...previous, text.trim()]);
    input.current.value = '';
  }
  return (
    <Modal className="chat" title="Portfolio assistant" onClose={close}>
      <div
        className="chat-log"
        role="log"
        ref={log}
        onClick={(e) => {
          if ((e.target as Element).closest('a')) close();
        }}
      >
        <p>Hi! Ask me about Harshdeep’s work, skills or experience.</p>
        {history.flatMap((q, i) => [
          <p key={'q' + i} className="question">
            {q}
          </p>,
          <p key={i}>{reply(q)}</p>,
        ])}
      </div>
      <div className="prompts">
        {['Who is he?', 'Projects', 'Skills', 'Contact'].map((q) => (
          <button key={q} onClick={() => ask(q)}>
            {q}
          </button>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input.current.value);
        }}
      >
        <input
          ref={input}
          aria-label="Ask about Harshdeep"
          maxLength={300}
          placeholder="Ask about Harshdeep…"
        />
        <button className="icon-btn" aria-label="Send question">
          <Send size={19} />
        </button>
      </form>
    </Modal>
  );
}
