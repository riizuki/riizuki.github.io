import { MotionConfig } from 'framer-motion';
import Hero from '../components/home/Hero';
import Manifesto from '../components/home/Manifesto';
import Works from '../components/home/Works';
import Feature from '../components/home/Feature';
import Stack from '../components/home/Stack';
import Expertise from '../components/home/Expertise';
import Honors from '../components/home/Honors';
import Experience from '../components/home/Experience';
import Journal from '../components/home/Journal';
import Contact from '../components/home/Contact';
import './Home.css';

// Editorial home page adapted from the Sillage template; scroll is smoothed by Lenis (LenisProvider).
export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="sl">
        <Hero />
        <Manifesto />
        <Works />
        <Feature />
        <Stack />
        <Expertise />
        <Honors />
        <Experience />
        <Journal />
        <Contact />
      </div>
    </MotionConfig>
  );
}
