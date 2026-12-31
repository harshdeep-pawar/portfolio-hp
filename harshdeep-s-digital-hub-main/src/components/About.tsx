import { Braces, Lightbulb, Layers3, BookOpen, BriefcaseBusiness, ArrowUpRight } from 'lucide-react';
import { Heading, Reveal, Spotlight } from './Common';
const stats = [
  ['6', 'months', 'Industry internship', 'experience'],
  ['4+', '', 'Hackathons attended', 'achievements'],
  ['3', '', 'Featured projects', 'projects'],
];
const values = [
  {
    icon: BriefcaseBusiness,
    title: 'Freelance client work',
    copy: 'I built a mobile-first clothing storefront for a local client in Indore.',
  },
  {
    icon: Layers3,
    title: 'Full stack development',
    copy: 'I connect React interfaces to Express APIs and MongoDB.',
  },
  {
    icon: Lightbulb,
    title: 'Problem solving',
    copy: 'I break a feature into smaller questions and test how the pieces work together.',
  },
  {
    icon: Braces,
    title: 'Development philosophy',
    copy: 'I aim for clear code and interfaces that make the next action obvious.',
  },
  {
    icon: BookOpen,
    title: 'Continuous learning',
    copy: 'I explore new tools through coursework, hackathons and projects.',
  },
];
export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <div className="bio">
          <Heading label="01 / About me">Beyond the Code</Heading>
          <div>
            <p>
              I am a Computer Science Engineering student at Chameli Devi Group of Institutions, Indore,
              with six months of hands-on industry experience in web and full-stack development.
            </p>
            <p>
              I specialize in building responsive web applications, developing backend APIs, integrating
              databases, and creating modern user interfaces using the MERN Stack.
            </p>
            <p>
              I enjoy solving technical problems, exploring emerging technologies, and transforming ideas
              into meaningful digital products.
            </p>
          </div>
        </div>
        <div className="bento">
          {stats.map(([number, unit, caption, id], i) => (
            <Reveal key={id} delay={i * 0.06} className="stat">
              <Spotlight className="panel">
                <a href={'#' + id}>
                  <ArrowUpRight />
                  <strong>
                    {number} <small>{unit}</small>
                  </strong>
                  {caption}
                </a>
              </Spotlight>
            </Reveal>
          ))}
          {values.map(({ icon: Icon, title, copy }, i) => (
            <Reveal key={title} delay={0.05 * (i % 3)}>
              <Spotlight className="panel">
                <Icon size={26} />
                <h3>{title}</h3>
                <p>{copy}</p>
                {i === 1 && (
                  <div className="stack-art" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </div>
                )}
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
