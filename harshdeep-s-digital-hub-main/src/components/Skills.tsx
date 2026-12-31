import { Boxes, Database, Network, Workflow } from 'lucide-react';
import { Heading, Reveal, Spotlight } from './Common';
const groups = [
  {
    title: 'Frontend development',
    description: 'Responsive layouts and reusable interfaces',
    skills: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    title: 'Programming languages',
    description: 'Application logic and algorithms',
    skills: ['C++', 'JavaScript', 'Python', 'C'],
  },
  {
    title: 'Backend development',
    description: 'Server logic and service integration',
    skills: ['Node.js', 'Express.js', 'REST APIs'],
  },
  { title: 'Databases', description: 'Document and relational data', skills: ['MongoDB', 'MySQL'] },
  {
    title: 'Development tools',
    description: 'Version control, API testing and builds',
    skills: ['Git', 'GitHub', 'Postman', 'Vite'],
  },
  {
    title: 'Computer science fundamentals',
    description: 'Principles behind the applications',
    skills: [
      'Object-Oriented Programming',
      'Data Structures and Algorithms',
      'Database Management Systems',
    ],
  },
];
const logos: Record<string, string> = {
  'C++': 'cplusplus',
  'React.js': 'react',
  'Next.js': 'nextjs',
  'Tailwind CSS': 'tailwindcss',
  'Node.js': 'nodejs',
  'Express.js': 'express',
  Vite: 'vitejs',
};
const concepts = {
  'REST APIs': Network,
  'Object-Oriented Programming': Boxes,
  'Data Structures and Algorithms': Workflow,
  'Database Management Systems': Database,
};
export default function Skills() {
  return (
    <section id="skills" className="section band">
      <div className="wrap">
        <Heading label="02 / Technical expertise">My Technical Arsenal</Heading>
        <div className="skills">
          {groups.map(({ title, description, skills }, i) => (
            <Reveal key={title} delay={0.04 * (i % 3)}>
              <Spotlight className="panel">
                <h3>{title}</h3>
                <p>{description}</p>
                <ul>
                  {skills.map((name) => {
                    const logo = logos[name] || name.toLowerCase();
                    const Icon = concepts[name];
                    return (
                      <li key={name}>
                        {Icon ? (
                          <Icon size={21} />
                        ) : (
                          <img
                            width="25"
                            height="25"
                            loading="lazy"
                            className={logo}
                            src={'/icons/' + logo + '.svg'}
                            alt=""
                          />
                        )}
                        {name}
                      </li>
                    );
                  })}
                </ul>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
