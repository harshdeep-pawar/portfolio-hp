import { useEffect, useState, useRef, type PointerEvent } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowDown, MapPin } from 'lucide-react';
import { ResumeLink, Socials } from './Common';

const clock = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Kolkata',
});
function LocalTime() {
  const [time, setTime] = useState(() => clock.format(new Date()));
  useEffect(() => {
    const id = setInterval(() => setTime(clock.format(new Date())), 10000);
    return () => clearInterval(id);
  }, []);
  return <span>{time} IST</span>;
}

function Portrait() {
  const reduced = useReducedMotion();
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const dx = useSpring(x, { stiffness: 80, damping: 18 }),
    dy = useSpring(y, { stiffness: 80, damping: 18 });
  function move(e: PointerEvent<HTMLDivElement>) {
    if (reduced || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.05);
    y.set((e.clientY - r.top - r.height / 2) * 0.05);
  }
  const photo = {
    src: '/portrait-924.webp',
    srcSet: '/portrait-540.webp 540w, /portrait-924.webp 924w',
    sizes: '(min-width: 900px) 46vw, 95vw',
    width: 924,
    height: 1232,
  };
  return (
    <div
      className="portrait"
      onPointerMove={move}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.div className="aura" style={{ x: dx, y: dy }} />
      <svg className="orbits" viewBox="0 0 600 600" fill="none" aria-hidden="true">
        <circle cx="300" cy="300" r="286" stroke="currentColor" opacity=".18" />
        <circle cx="300" cy="300" r="253" stroke="currentColor" opacity=".48" strokeDasharray="2 6" />
        <circle cx="300" cy="300" r="211" stroke="currentColor" opacity=".28" />
        <path
          d="M 14 300 A 286 286 0 0 1 157 52 M 443 52 A 286 286 0 0 1 586 300"
          stroke="currentColor"
          strokeWidth="6"
          strokeDasharray="1 9"
          opacity=".26"
        />
        <g fill="currentColor">
          {[
            [157, 52],
            [90, 159],
            [535, 206],
            [577, 371],
            [54, 445],
            [407, 71],
          ].map(([cx, cy]) => (
            <circle key={cx} cx={cx} cy={cy} r="3.5" />
          ))}
        </g>
      </svg>
      <div className="photo">
        {/* Key the white backdrop in the browser. Overlay the untouched face and shirt so the backdrop filter only affects the outer silhouette. */}
        <svg width="0" height="0" aria-hidden="true">
          <filter id="backdrop" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 -4 1 2.33" />
          </filter>
        </svg>
        <img {...photo} alt="Harshdeep Pawar" className="keyed" {...{ fetchpriority: 'high' }} />
        <img {...photo} alt="" className="foreground" aria-hidden="true" />
      </div>
      <motion.div className="overlays" style={{ x: dx, y: dy }} aria-hidden="true">
        {['react', 'nodedotjs', 'mongodb'].map((name) => (
          <div key={name} className={'satellite ' + name}>
            <img width="40" height="40" alt="" src={'/icons/' + name + '.svg'} />
          </div>
        ))}
        <i className="cross c1">+</i>
        <i className="cross c2">+</i>
      </motion.div>
      <div className="time">
        <MapPin size={15} /> Indore, IN <LocalTime />
      </div>
    </div>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();
  const primary = useRef<HTMLAnchorElement>(null);
  function magnet(e: PointerEvent) {
    if (reduced || e.pointerType !== 'mouse') return;
    const r = primary.current.getBoundingClientRect();
    primary.current.style.translate =
      (e.clientX - r.left - r.width / 2) * 0.045 +
      'px ' +
      (e.clientY - r.top - r.height / 2) * 0.1 +
      'px';
  }
  return (
    <section id="home" className="hero">
      <div className="grid-bg" />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="label">
            Software Engineer <span>/</span> Full Stack Developer
          </p>
          <h1>
            {['Building Digital', 'Experiences', 'Engineering Real', 'Solutions.'].map((line, i) => (
              <motion.span
                key={line}
                initial={reduced ? false : { opacity: 0.72, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06 * i, ease: 'easeOut' }}
              >
                {line}
                {i === 1 && <b className="accent">.</b>}{' '}
              </motion.span>
            ))}
          </h1>
          <p className="intro">
            Hi, I’m <strong>Harshdeep Pawar.</strong>
          </p>
          <p className="description">
            A passionate Software Engineer and Full Stack Developer focused on building scalable,
            responsive, and user-centric web applications. With hands-on industry experience in MERN
            Stack development, REST APIs, and modern frontend technologies, I transform ideas into
            functional digital solutions.
          </p>
          <div className="ctas">
            <a
              className="btn primary"
              href="#projects"
              ref={primary}
              onPointerMove={magnet}
              onPointerLeave={() => (primary.current.style.translate = '')}
            >
              Explore My Work <ArrowUpRight size={19} />
            </a>
            <ResumeLink />
          </div>
        </div>
        <Portrait />
        <div className="hero-base">
          <Socials />
          <a className="scroll-link" href="#about">
            <ArrowDown size={16} />
            Scroll to explore
          </a>
        </div>
      </div>
    </section>
  );
}
