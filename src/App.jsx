import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import NotchBar from './components/NotchBar.jsx';
import Home from './pages/Home.jsx';
import Notch from './pages/Notch.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Privacy from './pages/Privacy.jsx';
import Terms from './pages/Terms.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  const { pathname, hash } = useLocation();

  /* scroll to top on navigation, or to the hash target */
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  const onNotch = pathname.startsWith('/notch');

  return (
    <>
      {onNotch && <NotchBar />}
      <Header notch={onNotch} />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/notch" element={<Notch />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
