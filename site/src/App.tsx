import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { ContentNotice } from './components/ContentNotice';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Mentorship } from './components/Mentorship';
import { Projects } from './components/Projects';
import { Shop } from './components/Shop';
import { ContactIntentProvider } from './lib/contactIntent';

export function App() {
  return (
    // reducedMotion="user": respeita a preferência do sistema operacional.
    <MotionConfig reducedMotion="user">
      <ContactIntentProvider>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <ContentNotice />
        <Header />
        <main id="conteudo" tabIndex={-1}>
          <Hero />
          <About />
          <Projects />
          <Mentorship />
          <Contact />
          <Shop />
        </main>
        <Footer home="" />
      </ContactIntentProvider>
    </MotionConfig>
  );
}
