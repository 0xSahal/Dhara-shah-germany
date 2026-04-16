import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import DemoModal from './components/DemoModal';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import GermanyDream from './pages/GermanyDream';
import Batches from './pages/Batches';
import Testimonials from './pages/Testimonials';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';

export default function App() {
  const [demoOpen, setDemoOpen] = useState(false);
  const location = useLocation();
  const mainPaddingTop = location.pathname === '/' ? '0px' : '96px';

  return (
    <>
      <ScrollToTop />
      <Navbar onOpenDemo={() => setDemoOpen(true)} />
      <main style={{ paddingTop: mainPaddingTop }}>
        <Routes>
          <Route path="/" element={<Home onOpenDemo={() => setDemoOpen(true)} />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:level" element={<CourseDetail onOpenDemo={() => setDemoOpen(true)} />} />
          <Route path="/germany-dream" element={<GermanyDream />} />
          <Route path="/batches" element={<Batches onOpenDemo={() => setDemoOpen(true)} />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </>
  );
}
