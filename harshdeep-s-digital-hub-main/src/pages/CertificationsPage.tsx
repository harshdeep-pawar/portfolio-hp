import { motion, AnimatePresence } from 'framer-motion';
import { Award, X, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useCallback, useEffect } from 'react';

const certifications = [
  {
    title: "Wireless Hackathon – techFEST'25",
    issuer: 'SLIET & Unstop',
    date: '2025',
    description: "Participated in the Wireless Hackathon at techFEST'25, the Annual Technical Festival of Sant Longowal Institute of Engineering and Technology, Punjab.",
    image: '/certificates/wireless-hackathon.png',
  },
  {
    title: 'Gen AI Exchange Hackathon 2025',
    issuer: 'Google Cloud & Hack2skill',
    date: 'Jan 2026',
    description: 'Contributed a prototype for "AI-Powered Tool for Combating Misinformation" at the national Gen AI Exchange Hackathon by Google Cloud.',
    image: '/certificates/gen-ai-hackathon.png',
  },
  {
    title: 'Git Training Certification',
    issuer: 'IIT Bombay (Spoken Tutorial)',
    date: 'Dec 2025',
    description: 'Successfully completed Git training conducted remotely by IIT Bombay via EduPyramids with a score of 76.67%.',
    image: '/certificates/git-training.png',
  },
  {
    title: 'Core Java Programming (CRT)',
    issuer: 'Chameli Devi Group of Institutions',
    date: '2025',
    description: 'Completed corporate training on Core Java Programming during IV semester, scoring A grade in the assessment.',
    image: '/certificates/java-training.png',
  },
  {
    title: 'Linux Fundamentals (RH104)',
    issuer: 'Red Hat',
    date: 'Dec 2025',
    description: 'Attended Red Hat Training on Getting Started with Linux Fundamentals (RH104 - RHA) Ver. 9.1 with 16 credit hours.',
    image: '/certificates/redhat-linux.png',
  },
  {
    title: 'CSS, Bootstrap, JavaScript & PHP Stack',
    issuer: 'Udemy',
    date: 'Aug 2025',
    description: 'Completed the full stack course covering CSS, Bootstrap, JavaScript, and PHP — 8 total hours of content.',
    image: '/certificates/udemy-css-bootstrap.png',
  },
  {
    title: 'AWS Cloud Foundations',
    issuer: 'AWS Academy',
    date: 'Nov 2025',
    description: 'Completed AWS Academy Graduate Cloud Foundations training badge with 20 course hours.',
    image: '/certificates/aws-cloud.png',
  },
  {
    title: 'Frontend Web Developer – HTML CSS JS',
    issuer: 'Udemy',
    date: 'Sep 2025',
    description: 'Completed modern frontend web development course covering HTML, CSS, and JavaScript — 12 total hours.',
    image: '/certificates/udemy-frontend.png',
  },
  {
    title: 'CMake, Tests & Tooling for C/C++',
    issuer: 'Udemy',
    date: 'Sep 2025',
    description: 'Completed course on CMake, testing and tooling for C/C++ projects (2024 Edition) — 6.5 total hours.',
    image: '/certificates/udemy-cmake.png',
  },
  {
    title: 'Generative AI for Code Completion',
    issuer: 'Coursera',
    date: 'Aug 2025',
    description: 'Completed online course on Generative AI for Code Completion, authorized by Coursera Instructor Network.',
    image: '/certificates/coursera-genai.png',
  },
];

const CertificationsPage = () => {
  const [selectedCert, setSelectedCert] = useState<string | null>(null);
  const closeLightbox = useCallback(() => setSelectedCert(null), []);

  useEffect(() => {
    if (!selectedCert) return;
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && closeLightbox();
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [selectedCert, closeLightbox]);

  return (
    <div className="min-h-screen bg-background">
      <div className="section-container pt-20 sm:pt-24 pb-12 sm:pb-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6 sm:mb-8"
        >
          <ArrowLeft size={20} />
          <span className="font-medium text-sm sm:text-base">Back to Home</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-12"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            All <span className="gradient-text">Certifications</span>
          </h1>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            Courses and achievements that reflect my continuous learning journey
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary transition-all duration-300 card-glow cursor-pointer group"
              onClick={() => setSelectedCert(cert.image)}
            >
              <div className="aspect-[16/10] overflow-hidden bg-muted">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-4 sm:p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Award size={14} className="text-primary flex-shrink-0 sm:w-4 sm:h-4" />
                  <span className="text-[10px] sm:text-xs font-mono text-primary truncate">{cert.issuer}</span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-foreground mb-1.5 sm:mb-2 line-clamp-2">
                  {cert.title}
                </h3>
                <p className="text-muted-foreground text-xs sm:text-sm mb-2 sm:mb-3 line-clamp-2">
                  {cert.description}
                </p>
                <span className="text-[10px] sm:text-xs text-muted-foreground font-mono">{cert.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Animated Lightbox */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={closeLightbox}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={closeLightbox}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 bg-card border border-border rounded-full hover:bg-muted transition-colors z-10"
            >
              <X size={20} className="text-foreground sm:w-6 sm:h-6" />
            </motion.button>
            <motion.img
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              src={selectedCert}
              alt="Certificate preview"
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CertificationsPage;
