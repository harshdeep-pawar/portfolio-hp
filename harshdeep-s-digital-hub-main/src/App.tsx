import { lazy, Suspense, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import Index from './pages/Index';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import NotFound from './pages/NotFound';

const Chatbot = lazy(() => import('./components/Chatbot'));

function Layout() {
  const { pathname } = useLocation();
  const [chat, setChat] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    if (section) section.scrollIntoView({ behavior: 'instant' });
    if (pathname !== '/') {
      document.title =
        (pathname === '/projects'
          ? 'Projects'
          : pathname === '/certifications'
            ? 'Certifications'
            : 'Page not found') + ' | Harshdeep Pawar';
      document
        .querySelector('link[rel=canonical]')
        ?.setAttribute('href', 'https://portfolio-hp-777.vercel.app' + pathname);
    }
  }, [pathname]);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/projects" element={<Projects page />} />
          <Route path="/certifications" element={<Certifications page />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <button
        aria-label="Open portfolio assistant"
        className="chat-trigger"
        onClick={() => {
          setLoaded(true);
          setChat(true);
        }}
      >
        <MessageCircle size={23} />
      </button>
      {loaded && (
        <Suspense fallback={null}>
          <Chatbot open={chat} close={() => setChat(false)} />
        </Suspense>
      )}
    </>
  );
}
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Layout />
      </BrowserRouter>
    </MotionConfig>
  );
}
