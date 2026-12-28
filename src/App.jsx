import Header from './components/Header.jsx';
import Story from './components/Story.jsx';
import Projects from './components/Projects.jsx';
import { Skills, Background, Achievements, Certifications, Opportunity } from './components/Sections.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import useReveal from './hooks/useReveal.js';

export default function App() {
  useReveal();
  return (
    <>
      <Header />
      <main id="top">
        <Story />
        <Projects />
        <Skills />
        <Background />
        <Achievements />
        <Certifications />
        <Opportunity />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
