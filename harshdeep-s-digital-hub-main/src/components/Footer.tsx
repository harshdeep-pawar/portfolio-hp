import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-6 sm:py-8">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4"
        >
          <p className="text-muted-foreground text-xs sm:text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Harshdeep Pawar. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs sm:text-sm">
            Developed by <span className="text-primary font-semibold">Harshdeep Pawar</span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
