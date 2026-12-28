import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import ProfileSection from "./components/ui/ProfileSection";
import About from "./sections/About";
import AIPowered from "./sections/AIPowered";
import JourneyTimeline from "./components/ui/JourneyTimeline";
import TechSkillsCompact from "./components/ui/TechSkillsCompact";
import Projects from "./sections/Projects";
import TestimonialsCarousel from "./components/ui/TestimonialsCarousel";
import Contact from "./sections/Contact";
import ProjectsPage from "./pages/Projects";
import AboutPage from "./pages/About";
import ResumePage from "./pages/Resume";
import CaseStudiesPage from "./pages/CaseStudies";
import VisitorTracker from "./components/analytics/VisitorTracker";

function HomePage() {
  return (
    <>
      <Header />
      <ProfileSection />
      <About />
      <AIPowered />
      <JourneyTimeline />
      <TechSkillsCompact />
      <Projects />
      <TestimonialsCarousel />
      <Contact />
    </>
  );
}

export default function AppRouter() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <VisitorTracker />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
      </Routes>
    </Router>
  );
}
