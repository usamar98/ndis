import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import About from './components/About.jsx';
import WhyChoose from './components/WhyChoose.jsx';
import Journey from './components/Journey.jsx';
import ParticipantTypes from './components/ParticipantTypes.jsx';
import CareDashboard from './components/CareDashboard.jsx';
import Testimonials from './components/Testimonials.jsx';
import FAQ from './components/FAQ.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import FloatingContact from './components/FloatingContact.jsx';

export default function App() {
  return (
    <div className="min-h-[100dvh] bg-cloud text-ink">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <WhyChoose />
        <Journey />
        <ParticipantTypes />
        <CareDashboard />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
}
