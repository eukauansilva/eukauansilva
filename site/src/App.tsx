import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { Closing } from './components/Closing';
import { Contact } from './components/Contact';
import { ContentNotice } from './components/ContentNotice';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Mentorship } from './components/Mentorship';
import { Projects } from './components/Projects';
import { Themes } from './components/Themes';
import { Shop } from './components/Shop';
import { hero } from './content/site';
import { ContactIntentProvider } from './lib/contactIntent';
import { Intro } from './motion/Intro';
import { ScrollProgress } from './motion/ScrollProgress';
import { SmoothScroll } from './motion/SmoothScroll';

export function App() {
  return (
    // reducedMotion="user": respeita a preferência do sistema operacional.
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
      <Intro text={hero.headline.join(' ')}>
      <ContactIntentProvider>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <ContentNotice />
        <Header />
        <main id="conteudo" tabIndex={-1}>
          <Hero />
          <About />
          <Themes />
          <Projects />
          <Mentorship />
          <Contact />
          <Shop />
          <Closing />
        </main>
        <Footer home="" />
        <ScrollProgress />
      </ContactIntentProvider>
      </Intro>
      </SmoothScroll>
    </MotionConfig>
  );
}
