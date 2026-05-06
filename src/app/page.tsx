import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Treatments from '../components/Treatments';
import Benefits from '../components/Benefits';
import AppointmentCTA from '../components/AppointmentCTA';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import HospitalGallery from '../components/HospitalGallery';
import InsuranceMarquee from '../components/InsuranceMarquee';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-warm-bg">
      <Navbar />
      <Hero />
      <About />
      <Treatments />
      <InsuranceMarquee />
      <HospitalGallery />
      <Benefits />
      <AppointmentCTA />
      <Contact />
      <Footer />
    </main>
  );
}
