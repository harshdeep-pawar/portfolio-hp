import { useState, useRef, useLayoutEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  ArrowUpRight,
  Maximize,
  Minimize,
  Minus,
  Plus,
  ChevronLeft,
  ChevronRight,
  BriefcaseBusiness,
  CodeXml,
  ScanEye,
  ExternalLink,
} from 'lucide-react';
import { credentials, events, previews, type Credential } from '@/data/credentials';
import { Heading, Modal, Reveal } from './Common';

function CertificateViewer({ initial, close }: { initial: Credential; close: () => void }) {
  const [index, setIndex] = useState(previews.indexOf(initial));
  const [zoom, setZoom] = useState(1);
  const [original, setOriginal] = useState(false);
  const [full, setFull] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = viewport.current;
    el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
  }, [zoom, full, index]);
  const item = previews[index];
  function change(step: number) {
    setOriginal(false);
    setZoom(1);
    setIndex((i) => (i + step + previews.length) % previews.length);
  }
  const url = '/certificates/' + item.file;
  const pdf = item.file.endsWith('.pdf');
  const imageUrl = pdf ? url.replace('.pdf', '.webp') : url;
  return (
    <Modal
      className={'viewer ' + (full ? 'full' : '')}
      title={item.title}
      onClose={close}
      onArrow={change}
    >
      <div className="viewer-tools">
        <button className="icon-btn" aria-label="Previous certificate" onClick={() => change(-1)}>
          <ChevronLeft />
        </button>
        <span aria-live="polite" className="micro">
          {index + 1} / {previews.length}
          <span className="sr-only">{item.title}</span>
        </span>
        <button className="icon-btn" aria-label="Next certificate" onClick={() => change(1)}>
          <ChevronRight />
        </button>
        <div className="grow" />
        {pdf && (
          <button
            className="icon-btn text-xs"
            aria-pressed={original}
            aria-label="Show original PDF"
            onClick={() => {
              setZoom(1);
              setOriginal((v) => !v);
            }}
          >
            {original ? 'Image' : 'PDF'}
          </button>
        )}
        {!original && (
          <>
            <button
              className="icon-btn"
              aria-label="Zoom out"
              disabled={zoom <= 1}
              onClick={() => setZoom(zoom - 0.5)}
            >
              <Minus size={19} />
            </button>
            <button
              className="icon-btn"
              aria-label="Zoom in"
              disabled={zoom >= 4}
              onClick={() => setZoom(zoom + 0.5)}
            >
              <Plus size={19} />
            </button>
          </>
        )}
        <button
          className="icon-btn"
          aria-label={full ? 'Exit fullscreen' : 'Fullscreen preview'}
          onClick={() => setFull(!full)}
        >
          {full ? <Minimize size={19} /> : <Maximize size={19} />}
        </button>
        <a
          href={url}
          className="icon-btn"
          target="_blank"
          rel="noreferrer"
          aria-label="Open original in a new tab"
        >
          <ExternalLink size={18} />
        </a>
      </div>
      <motion.div
        ref={viewport}
        className="view-area"
        key={index}
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
      >
        {original ? (
          <iframe title={item.title} src={url} />
        ) : (
          <img
            alt={item.title + ' certificate from ' + item.issuer}
            src={imageUrl}
            style={{ width: zoom * 100 + '%', height: zoom * 100 + '%' }}
          />
        )}
      </motion.div>
    </Modal>
  );
}

function Card({ item, show }: { item: Credential; show: (item: Credential) => void }) {
  return (
    <article className={'credential panel ' + (item.file ? 'has-image' : '')}>
      {item.file && (
        <button className="thumbnail" aria-label={'Preview ' + item.title} onClick={() => show(item)}>
          <img
            loading="lazy"
            src={'/thumbs/' + item.file.replace(/\.(png|pdf)$/, '.webp')}
            alt={item.title + ' certificate'}
            width="520"
            height="380"
          />
        </button>
      )}
      <div className="credential-info">
        <div className="issuer">
          {item.logo ? (
            <img width="23" height="23" src={'/icons/' + item.logo + '.svg'} loading="lazy" alt="" />
          ) : (
            <Award size={21} />
          )}
          {item.issuer}
          {item.date && <span>{item.date}</span>}
        </div>
        <h3>{item.title}</h3>
        <p>{item.topic}</p>
        {item.file && (
          <div className="card-links">
            <button className="text-link" onClick={() => show(item)}>
              <ScanEye size={16} />
              View Certificate
            </button>
            {item.verify && (
              <a className="text-link" href={item.verify} target="_blank" rel="noreferrer">
                Verify <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
export default function Certifications({ page = false }) {
  const [current, show] = useState<Credential | null>(null);
  const items = page ? credentials : credentials.slice(0, 7);
  return (
    <>
      <section className={'section ' + (page ? 'page' : '')} id="certifications">
        <div className="wrap">
          <Heading label="05 / Certifications" page={page}>
            Learning Never Stops
          </Heading>
          <div className="credentials">
            {[...items]
              .sort((a, b) => Number(!!b.file) - Number(!!a.file))
              .map((c, i) => (
                <Reveal
                  key={c.title}
                  delay={(i % 3) * 0.05}
                  className={c.file ? 'with-file' : 'text-card'}
                >
                  <Card item={c} show={show} />
                </Reveal>
              ))}
          </div>
          {!page && (
            <a className="text-link mt-6" href="/certifications">
              View all certifications <ArrowUpRight size={17} />
            </a>
          )}
        </div>
      </section>
      <section id="achievements" className="section band">
        <div className="wrap">
          <Heading label="06 / Hackathons & achievements">Beyond the Classroom</Heading>
          <div className="events">
            <Reveal className="milestones">
              <div>
                <BriefcaseBusiness />
                <h3>Internship completed</h3>
                <p>Six months of web development at Codaphics Private Limited.</p>
              </div>
              <div>
                <CodeXml />
                <h3>4+ hackathons</h3>
                <p>
                  I participated in Smart India Hackathon (SIH), HackWave, Gen AI Exchange and the
                  Wireless Hackathon.
                </p>
              </div>
            </Reveal>
            {events.map((item) => (
              <Reveal key={item.title}>
                <Card item={item} show={show} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      {current && <CertificateViewer initial={current} close={() => show(null)} />}
    </>
  );
}
