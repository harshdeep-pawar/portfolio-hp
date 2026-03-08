import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Github, Linkedin, Mail, MapPin, Instagram } from 'lucide-react';

const contactLinks = [
  {
    icon: Github,
    label: 'GitHub',
    value: 'harshdeep-pawar',
    href: 'https://github.com/harshdeep-pawar',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'harshdeep-pawar-harshdeep16',
    href: 'https://www.linkedin.com/in/harshdeep-pawar-harshdeep16/',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'harshdeeppawar2006@gmail.com',
    href: 'mailto:harshdeeppawar2006@gmail.com',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: 'harshdeep_16.1',
    href: 'https://www.instagram.com/harshdeep_16.1?igsh=MW9jZ2Nla3g1ZnA5Yg==',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Indore, Madhya Pradesh',
    href: null,
  },
];

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" className="section-padding">
      <div className="section-container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            Feel free to reach out for collaborations or just a friendly hello!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 max-w-4xl mx-auto">
          {contactLinks.map((contact, index) => (
            <motion.div
              key={contact.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              {contact.href ? (
                <a
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-card border border-border rounded-xl p-5 sm:p-6 text-center hover:border-primary transition-all duration-300 card-glow h-full"
                >
                  <contact.icon className="w-7 h-7 sm:w-8 sm:h-8 text-primary mx-auto mb-2 sm:mb-3" />
                  <h3 className="font-semibold text-foreground mb-1 text-sm sm:text-base">{contact.label}</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm break-all">{contact.value}</p>
                </a>
              ) : (
                <div className="bg-card border border-border rounded-xl p-5 sm:p-6 text-center h-full">
                  <contact.icon className="w-7 h-7 sm:w-8 sm:h-8 text-primary mx-auto mb-2 sm:mb-3" />
                  <h3 className="font-semibold text-foreground mb-1 text-sm sm:text-base">{contact.label}</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm">{contact.value}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
