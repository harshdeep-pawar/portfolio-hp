import { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Moon, Sun, Monitor, Check } from 'lucide-react';
import { Logo, ResumeLink, Modal } from './Common';
import { navigation } from '@/data/profile';

const themes = { dark: Moon, light: Sun, system: Monitor };
type Theme = keyof typeof themes;
function ThemeSwitch() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const t = localStorage.getItem('hp-theme');
      if (t === 'light' || t === 'system') return t;
    } catch {
      /* Use the default when storage is blocked. */
    }
    return 'dark';
  });
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const query = matchMedia('(prefers-color-scheme: light)');
    const apply = () => {
      document.documentElement.className =
        theme === 'system' ? (query.matches ? 'light' : 'dark') : theme;
    };
    apply();
    query.addEventListener('change', apply);
    return () => query.removeEventListener('change', apply);
  }, [theme]);
  useEffect(() => {
    if (!open) return;
    function dismiss(e: Event) {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open]);
  const Icon = theme === 'dark' ? Sun : theme === 'light' ? Moon : Monitor;
  return (
    <div
      className="relative"
      ref={box}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false);
          trigger.current.focus();
        }
      }}
    >
      <button
        ref={trigger}
        className="icon-btn"
        onClick={() => setOpen(!open)}
        aria-label={'Change theme, currently ' + theme}
        aria-expanded={open}
      >
        <Icon size={20} />
      </button>
      {open && (
        <div className="theme-pop">
          {(Object.keys(themes) as Theme[]).map((t) => {
            const Symbol = themes[t];
            return (
              <button
                key={t}
                aria-pressed={t === theme}
                onClick={() => {
                  setTheme(t);
                  setOpen(false);
                  trigger.current.focus();
                  try {
                    localStorage.setItem('hp-theme', t);
                  } catch {
                    /* In-memory preference remains active. */
                  }
                }}
              >
                <Symbol size={17} />
                {t}
                {t === theme && <Check size={16} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const [drawer, setDrawer] = useState(false);
  const [active, setActive] = useState(pathname === '/' ? 'home' : pathname.slice(1));
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress, scrollY } = useScroll();
  function track(y: number) {
    setScrolled(y > 12);
    if (pathname !== '/') return;
    const current = navigation
      .map((n) => n.toLowerCase())
      .reverse()
      .find(
        (id) =>
          (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <
          window.innerHeight * 0.33,
      );
    setActive(
      y + window.innerHeight >= document.documentElement.scrollHeight - 2
        ? 'contact'
        : current || 'home',
    );
  }
  useMotionValueEvent(scrollY, 'change', track);
  useEffect(() => {
    const wide = matchMedia('(min-width: 1050px)');
    const close = () => {
      if (wide.matches) setDrawer(false);
    };
    wide.addEventListener('change', close);
    return () => wide.removeEventListener('change', close);
  }, []);
  function links(mobile = false) {
    return navigation.map((name) => {
      const id = name.toLowerCase();
      return (
        <a
          key={id}
          href={'/#' + id}
          aria-current={active === id ? 'location' : undefined}
          onClick={() => setDrawer(false)}
        >
          {name}
          {active === id && !mobile && <motion.span layoutId="active" transition={{ duration: 0.25 }} />}
        </a>
      );
    });
  }
  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <div className="wrap bar">
        <Logo />
        <nav aria-label="Main">{links()}</nav>
        <div className="actions">
          <ThemeSwitch />
          <ResumeLink compact />
          <button
            className="hamburger icon-btn"
            aria-label="Open navigation"
            aria-expanded={drawer}
            onClick={() => setDrawer(true)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      {drawer && (
        <Modal title="Navigation" className="drawer" onClose={() => setDrawer(false)}>
          <nav aria-label="Mobile">{links(true)}</nav>
        </Modal>
      )}
    </header>
  );
}
