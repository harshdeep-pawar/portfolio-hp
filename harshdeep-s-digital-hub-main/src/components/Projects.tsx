import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    title: 'Cloth Store Website',
    description: 'A freelance e-commerce project for a clothing store with modern UI and seamless shopping experience.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    liveUrl: 'https://the-vibe-vault.vercel.app/',
    type: 'Freelance Project',
  },
  {
    title: 'PromptPortal',
    description: 'A prompt engineering learning platform to help users master AI prompt crafting techniques.',
    tech: ['React.js', 'Node.js (npm)', 'Vite', 'HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://harshdeep-pawar.github.io/promptportal/',
    type: 'Personal Project',
  },
  {
    title: 'To-Do List App',
    description: 'A clean and functional task management application for organizing daily activities.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://harshdeep-pawar.github.io/to-do-web-page-/',
    type: 'Personal Project',
  },
  {
    title: 'Food Order Website',
    description: 'A food ordering platform with an intuitive interface for browsing and ordering meals.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://harshdeep-pawar.github.io/hp-foods/',
    type: 'Personal Project',
  },
  {
    title: 'Tic Tac Toe Game',
    description: 'A classic Tic Tac Toe game with a clean interface and interactive gameplay.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://harshdeep-pawar.github.io/Tic-Tac-Toe-game-web/',
    type: 'Personal Project',
  },
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="section-padding bg-card/50">
      <div className="section-container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            A collection of projects I've built to solve real problems
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects.slice(0, 3).map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className="project-card group"
            >
              <div className="p-5 sm:p-6 lg:p-8 flex flex-col h-full">
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <span className="text-[10px] sm:text-xs font-mono text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                    {project.type}
                  </span>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
                    aria-label={`View ${project.title} live`}
                  >
                    <ExternalLink size={18} className="text-muted-foreground hover:text-primary" />
                  </a>
                </div>

                <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] sm:text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-8 sm:mt-10"
        >
          <Link
            to="/projects"
            className="btn-primary inline-flex items-center gap-2"
          >
            View All Projects
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
