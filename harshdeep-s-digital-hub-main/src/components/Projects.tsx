import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Plus, Github, Monitor, Smartphone } from 'lucide-react';
import { Heading, Modal, Reveal, Tags } from './Common';
import { projects, filters, archive, type Project, type Filter } from '@/data/projects';
import { profile } from '@/data/profile';

function Links({ item }: { item: Pick<Project, 'repo' | 'live'> }) {
  return (
    <div className="project-links">
      <a href={profile.github + '/' + item.repo} rel="noreferrer" target="_blank" className="text-link">
        <Github size={17} />
        GitHub
      </a>
      {item.live && (
        <a href={item.live} rel="noreferrer" target="_blank" className="text-link">
          Live Demo <ArrowUpRight size={17} />
        </a>
      )}
    </div>
  );
}
function Screenshot({ item, mobile = false }: { item: Project; mobile?: boolean }) {
  const size = mobile ? 390 : 1360;
  return (
    <img
      loading="lazy"
      width={size}
      height={mobile ? 844 : 880}
      alt={item.title + (mobile ? ' mobile view' : ' desktop view')}
      src={'/projects/' + item.id + '-' + size + '.webp'}
    />
  );
}
function Architecture({ item }: { item: Project }) {
  return (
    <ol className="architecture" aria-label="System architecture">
      {item.architecture.map((step, i) => (
        <li key={step}>
          {i > 0 && <ArrowRight size={16} />}
          {step}
        </li>
      ))}
    </ol>
  );
}
function Study({ item, close }: { item: Project; close: () => void }) {
  const [mobile, setMobile] = useState(false);
  return (
    <Modal title={item.title} onClose={close} className="study" onArrow={() => setMobile((m) => !m)}>
      <div className="study-inner">
        <div className="switcher">
          {[false, true].map((m) => (
            <button
              key={String(m)}
              className="btn"
              aria-pressed={m === mobile}
              onClick={() => setMobile(m)}
            >
              {m ? (
                <>
                  <Smartphone size={17} />
                  Mobile
                </>
              ) : (
                <>
                  <Monitor size={17} />
                  Desktop
                </>
              )}
            </button>
          ))}
        </div>
        <motion.div
          key={String(mobile)}
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 1 }}
          className="gallery"
        >
          <Screenshot item={item} mobile={mobile} />
        </motion.div>
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="micro">{item.category}</span>
          <Links item={item} />
        </div>
        <h3>Overview</h3>
        <p>{item.description}</p>
        <h3>Problem</h3>
        <p>{item.problem}</p>
        <h3>Solution</h3>
        <p>{item.solution}</p>
        <h3>My role</h3>
        <p>{item.role}</p>
        <h3>Technology stack</h3>
        <Tags items={item.stack} />
        <h3>System architecture</h3>
        <Architecture item={item} />
        <h3>Key features</h3>
        <ul>
          {item.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <h3>Implementation</h3>
        <p>{item.implementation}</p>
        <h3>Engineering challenge</h3>
        <p>{item.challenge}</p>
        <h3>Outcome</h3>
        <p>{item.outcome}</p>
        <Links item={item} />
      </div>
    </Modal>
  );
}
export default function Projects({ page = false }) {
  const [category, setCategory] = useState<Filter>('All Projects');
  const [selected, select] = useState<Project | null>(null);
  return (
    <section id="projects" className={'section band ' + (page ? 'page' : '')}>
      <div className="wrap">
        <Heading label="04 / Featured projects" page={page}>
          Selected Work
        </Heading>
        <div className="project-head">
          <p>Real projects. Practical solutions. Thoughtful engineering.</p>
          <div className="switcher" role="group" aria-label="Filter projects">
            {filters.map((f) => (
              <button key={f} aria-pressed={category === f} onClick={() => setCategory(f)}>
                {f}
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite" className="sr-only">
          {projects.filter((p) => category === 'All Projects' || p.filters.includes(category)).length}{' '}
          featured projects
        </div>
        <AnimatePresence initial={false} mode="popLayout">
          {projects.map((p, i) =>
            category !== 'All Projects' && !p.filters.includes(category) ? null : (
              <motion.article
                layout="position"
                key={p.id}
                className={'project ' + p.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.32 }}
              >
                <Reveal>
                  <button
                    className="preview"
                    aria-label={'Preview ' + p.title}
                    onClick={() => select(p)}
                  >
                    <span className="desktop">
                      <span aria-hidden="true">● ● ●</span>
                      <Screenshot item={p} />
                    </span>
                    <span className="phone">
                      <Screenshot item={p} mobile />
                    </span>
                  </button>
                </Reveal>
                <Reveal className="work-copy">
                  <div className="micro">
                    0{i + 1} / {p.category}
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <Tags items={p.stack} />
                  {i === 0 && <Architecture item={p} />}
                  <div className="work-actions">
                    <button className="btn" onClick={() => select(p)}>
                      View Case Study <ArrowUpRight size={17} />
                    </button>
                    <Links item={p} />
                  </div>
                </Reveal>
              </motion.article>
            ),
          )}
        </AnimatePresence>
        {category === 'All Projects' && (
          <details className="archive" open={page}>
            <summary>
              Earlier frontend projects <Plus />
            </summary>
            {archive.map((p) => (
              <div key={p.repo}>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </div>
                <Links item={p} />
              </div>
            ))}
          </details>
        )}
        {!page && (
          <a className="text-link" href="/projects">
            View all projects <ArrowUpRight size={17} />
          </a>
        )}
        {selected && <Study item={selected} close={() => select(null)} />}
      </div>
    </section>
  );
}
