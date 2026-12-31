import { ArrowUp } from 'lucide-react';
import { Logo, Socials } from './Common';
export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-inner">
          <Logo />
          <div>
            <strong>Harshdeep Pawar</strong>
            <p>Software Engineer &amp; Full Stack Developer</p>
          </div>
          <nav aria-label="Footer">
            {['About', 'Projects', 'Achievements', 'Education', 'Contact'].map((s) => (
              <a key={s} href={'/#' + s.toLowerCase()}>
                {s}
              </a>
            ))}
          </nav>
          <Socials extended />
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} Harshdeep Pawar{' '}
          <a href="#main" className="text-link">
            Back to top <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
