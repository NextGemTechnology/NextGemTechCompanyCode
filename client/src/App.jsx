import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Header } from './components/common/Header.jsx';
import { Footer } from './components/common/Footer.jsx';
import { AnimatedBackground } from './components/common/AnimatedBackground.jsx';
import { Home } from './pages/Home.jsx';
import { About } from './pages/About.jsx';
import { Services } from './pages/Services.jsx';
import { Products } from './pages/Products.jsx';
import { Projects } from './pages/Projects.jsx';
import { Careers } from './pages/Careers.jsx';
import { Contact } from './pages/Contact.jsx';
import { Legal } from './pages/Legal.jsx';
import { AdminLogin } from './pages/AdminLogin.jsx';
import { AdminDashboard } from './pages/AdminDashboard.jsx';
import { NotFound } from './pages/NotFound.jsx';
import { useAuth } from './context/AuthContext.jsx';

function AdminRouteHandler() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <AdminDashboard /> : <AdminLogin />;
}

export function App() {
  return (
    <>
      <AnimatedBackground />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<Products />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Legal type="privacy" />} />
          <Route path="/terms" element={<Legal type="terms" />} />
          <Route path="/cookies" element={<Legal type="cookies" />} />
          <Route path="/refund-policy" element={<Legal type="refund" />} />
          <Route path="/copyright" element={<Legal type="copyright" />} />
          <Route path="/admin" element={<AdminRouteHandler />} />
          <Route path="/admin/*" element={<AdminRouteHandler />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
