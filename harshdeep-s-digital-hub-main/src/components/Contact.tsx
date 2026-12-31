import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Copy, Check, Eye, MapPin, Phone } from 'lucide-react';
import { profile } from '@/data/profile';
import { ResumeLink, Socials, Reveal } from './Common';
export default function Contact() {
  const [copied, setCopied] = useState('');
  const [draft, setDraft] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied('Email copied');
    } catch {
      setCopied('Select the email address to copy it manually.');
    }
    setTimeout(() => setCopied(''), 3500);
  }
  function compose(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const read = (k: string) => String(form.get(k)).trim();
    const body = read('message') + '\n\n' + read('name') + '\n' + read('email');
    window.location.href =
      'mailto:' +
      profile.email +
      '?subject=' +
      encodeURIComponent(read('subject')) +
      '&body=' +
      encodeURIComponent(body);
    setDraft(true);
  }
  return (
    <section className="section contact" id="contact">
      <div className="wrap contact-grid">
        <Reveal>
          <p className="label">08 / Contact</p>
          <h2>
            Have an Idea?
            <br />
            Let’s Build Something <span className="accent">Meaningful.</span>
          </h2>
          <p className="my-6">
            I’m interested in software engineering opportunities, full-stack development projects, and
            meaningful technical collaborations.
          </p>
          <div className="email">
            <a href={'mailto:' + profile.email}>{profile.email}</a>
            <button className="icon-btn" onClick={copy} aria-label="Copy email">
              {copied === 'Email copied' ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>
          <span role="status" className="accent text-sm">
            {copied}
          </span>
          <a className="text-link" href="tel:+917804034619">
            <Phone size={17} />
            {profile.phone}
          </a>
          <p className="flex gap-2 items-center text-sm my-2">
            <MapPin size={17} />
            {profile.location}
          </p>
          <Socials extended />
          <div id="resume" className="ctas mt-5">
            <ResumeLink />
            <a className="text-link" href="/resume.pdf" rel="noreferrer" target="_blank">
              <Eye size={17} />
              View Resume
            </a>
          </div>
        </Reveal>
        <Reveal className="panel">
          <form onSubmit={compose} onInput={() => setDraft(false)}>
            <h3>Write an email</h3>
            {['Name', 'Email', 'Subject'].map((field) => (
              <label key={field}>
                {field}
                <input
                  name={field.toLowerCase()}
                  required
                  type={field === 'Email' ? 'email' : 'text'}
                  autoComplete={field === 'Subject' ? 'off' : field.toLowerCase()}
                  pattern={field === 'Email' ? undefined : '.*\\S.*'}
                  maxLength={100}
                />
              </label>
            ))}
            <label>
              Message
              <textarea
                rows={4}
                required
                name="message"
                maxLength={1200}
                onChange={(e) =>
                  e.target.setCustomValidity(e.target.value.trim() ? '' : 'Enter a message.')
                }
              />
            </label>
            <button className="btn primary">
              Open email app <ArrowUpRight size={18} />
            </button>
            <p role="status">
              {draft
                ? 'Send the draft in your email app. If nothing opened, copy my address and email me directly.'
                : 'This opens a draft in your email app for you to review and send.'}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
