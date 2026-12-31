import { useLayoutEffect, useRef, type ReactNode, type PointerEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Download, Github, Linkedin, Instagram, Mail, X } from 'lucide-react';
import { profile } from '@/data/profile';

export function Logo() {
  return (
    <a className="brand" href="/#home" aria-label="Harshdeep Pawar home">
      <img src="/hp.svg" width="54" height="40" alt="" />
    </a>
  );
}
export function ResumeLink({ compact = false }) {
  return (
    <a className="btn" href="/resume.pdf" download="Harshdeep-Pawar-Resume.pdf">
      {compact ? 'Resume' : 'Download Resume'} <Download size={17} />
    </a>
  );
}
export function Socials({ extended = false }) {
  return (
    <div className="socials">
      <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
        <Github size={20} />
        {!extended && 'GitHub'}
      </a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <Linkedin size={20} />
        {!extended && 'LinkedIn'}
      </a>
      {extended && (
        <>
          <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
            <Instagram size={20} />
          </a>
          <a href={'mailto:' + profile.email} aria-label="Email Harshdeep">
            <Mail size={20} />
          </a>
        </>
      )}
    </div>
  );
}
export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '80px' }}
      transition={{ duration: 0.56, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
export function Heading({
  label,
  children,
  page = false,
}: {
  label: string;
  children: ReactNode;
  page?: boolean;
}) {
  const Tag = page ? 'h1' : 'h2';
  return (
    <Reveal className="heading">
      <p className="label">{label}</p>
      <Tag>
        {children}
        <span className="accent">.</span>
      </Tag>
    </Reveal>
  );
}
export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
export function Spotlight({ children, className = '' }: { children: ReactNode; className?: string }) {
  function light(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', e.clientX - box.left + 'px');
    e.currentTarget.style.setProperty('--y', e.clientY - box.top + 'px');
  }
  return (
    <div className={'spot ' + className} onPointerMove={light}>
      {children}
    </div>
  );
}
export function Modal({
  title,
  children,
  onClose,
  className = '',
  onArrow,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  className?: string;
  onArrow?: (step: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const opener = document.activeElement;
    el.showModal();
    return () => {
      el.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.currentTarget === e.target) onClose();
      }}
      onKeyDown={(e) => {
        if (onArrow && ['ArrowRight', 'ArrowLeft'].includes(e.key)) {
          e.preventDefault();
          onArrow(e.key === 'ArrowRight' ? 1 : -1);
        }
      }}
    >
      <div className="modal-body">
        <div className="modal-nav">
          <h2>{title}</h2>
          <button aria-label="Close" className="icon-btn" onClick={onClose}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
