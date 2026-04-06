import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { WhoIsThisFor } from "@/components/WhoIsThisFor";
import { Transformation } from "@/components/Transformation";
import { Courses } from "@/components/Courses";
import { Mentor } from "@/components/Mentor";
import { StudentWork } from "@/components/StudentWork";
import { Testimonials } from "@/components/Testimonials";
import { Roadmap } from "@/components/Roadmap";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { FloatingNotification } from "@/components/FloatingNotification";

const HomePage = () => (
  <main>
    <Navbar />
    <Hero />
    <Stats />
    <WhoIsThisFor />
    <Transformation />
    <Courses />
    <Mentor />
    <StudentWork />
    <Testimonials />
    <Roadmap />
    <CTA />
    <Footer />
    <FloatingNotification />
  </main>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
