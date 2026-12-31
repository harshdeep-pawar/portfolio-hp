import { useRef } from 'react';
import { motion, useScroll, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Heading, Reveal, Tags } from './Common';
import { tools } from '@/data/profile';
export default function Experience() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start 70%', 'end 65%'] });
  const reduced = useReducedMotion();
  return (
    <section className="section" id="experience" ref={section}>
      <div className="wrap history">
        <Heading label="03 / Experience">Experience That Shapes My Engineering</Heading>
        <Reveal className="timeline">
          <div className="track">
            <motion.div style={{ scaleY: reduced ? 1 : scrollYProgress }} />
          </div>
          <p className="micro">April – September 2026 · 6 months</p>
          <h3>Web Development Intern</h3>
          <p className="company">Codaphics Private Limited</p>
          <p>
            I worked on e-commerce web applications, building backend APIs and connecting React
            interfaces to backend services.
          </p>
          <details>
            <summary>
              Internship contributions <Plus size={18} />
            </summary>
            <ul>
              <li>Developed REST APIs with Node.js and Express.js and worked with MongoDB.</li>
              <li>Integrated frontend features using React, JavaScript, HTML5, CSS and Tailwind CSS.</li>
              <li>Tested API requests and responses in Postman.</li>
              <li>Collaborated with the development team using Git and GitHub.</li>
            </ul>
          </details>
          <Tags items={tools} />
        </Reveal>
      </div>
    </section>
  );
}
