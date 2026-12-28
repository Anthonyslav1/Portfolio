import { useEffect } from "react";
import "@/App.css";
import Lenis from "lenis";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider, STATIC_SITE, PORTFOLIO_API } from "@/context/AuthContext";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Marquee } from "@/components/portfolio/Marquee";
import { About } from "@/components/portfolio/About";
import { Timeline } from "@/components/portfolio/Timeline";
import { OriginTrace } from "@/components/portfolio/OriginTrace";
import { Projects } from "@/components/portfolio/Projects";
import { StartupGuide } from "@/components/portfolio/StartupGuide";
import { JournalSection } from "@/components/portfolio/JournalSection";
import { Speaking } from "@/components/portfolio/Speaking";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import JournalPost from "@/components/portfolio/JournalPost";
import AdminLogin from "@/components/admin/AdminLogin";
import AdminDashboard from "@/components/admin/AdminDashboard";
import PasswordForm from "@/components/admin/PasswordForm";
import ForgotPassword from "@/components/admin/ForgotPassword";
import ResetPassword from "@/components/admin/ResetPassword";
import { ProtectedRoute } from "@/components/admin/ProtectedRoute";

import { usePublicRepositories } from "@/hooks/usePublicRepositories";

function Home() {
  const repositories = usePublicRepositories();
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [hash]);
  return (
  <>
    <Navbar />
    <main>
      <Hero />
      <Marquee />
      <About repositoryCount={repositories.data.length} />
      <Timeline />
      <OriginTrace />
      <Projects repositories={repositories} />
      <StartupGuide />
      <JournalSection />
      <Speaking />
      <Contact />
    </main>
    <Footer />
  </>
  );
}

function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.09, anchors: { offset: -80 } });
    return () => lenis.destroy();
  }, []);

  return (
    <div className="App">
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/journal/:slug" element={<JournalPost />} />
            {!STATIC_SITE && (<>
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/forgot-password" element={PORTFOLIO_API ? <PasswordForm recovery /> : <ForgotPassword />} />
            <Route path="/admin/reset-password" element={PORTFOLIO_API ? <PasswordForm recovery /> : <ResetPassword />} />
            <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
            </>)}
            <Route path="*" element={<Home />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
      <Toaster theme="dark" position="bottom-right" />
    </div>
  );
}

export default App;
