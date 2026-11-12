import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Cut, CutImage, Trail } from '../motion/reveal';

export default function Honors() {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);

  const certificates = t('certificates.list', { returnObjects: true });
  const list = Array.isArray(certificates) ? certificates.slice(0, 6) : [];

  // How far the track must travel so its last frame ends flush with the right gutter.
  useEffect(() => {
    if (reduce) return undefined;
    const measure = () => {
      const stage = stageRef.current;
      const track = trackRef.current;
      if (!stage || !track) return;
      const gutter = parseFloat(getComputedStyle(stage).paddingLeft) || 0;
      setDistance(Math.max(0, track.scrollWidth - (stage.clientWidth - gutter * 2)));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [reduce, list.length]);

  // Pinned under the navbar: vertical scroll drives the track sideways.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start 64px', 'end end'] });
  const x = useTransform(scrollYProgress, (p) => -p * distance);

  const tracking = !reduce;

  return (
    <section
      ref={sectionRef}
      className="sl-honors"
      id="honors"
      data-track={tracking || undefined}
      style={tracking ? { height: `calc(100svh - 4rem + ${distance}px)` } : undefined}
    >
      <div ref={stageRef} className="sl-honors__stage">
        <div className="sl-honors__head sl-grid sl-head">
          <Trail className="sl-t2">{t('home.honors')}</Trail>
          <div style={{ display: 'grid', gap: 14, justifyItems: 'start' }}>
            <p className="sl-t7">{t('home.honorsIntro')}</p>
            <NavLink to="/certificates" className="sl-link sl-t3">{t('certificates.title')}</NavLink>
          </div>
        </div>

        <motion.ol ref={trackRef} className="sl-honors__track" style={tracking ? { x } : undefined}>
          {list.map((cert, index) => (
            <li key={cert.title + cert.date} className="sl-honors__frame">
              <Cut className="sl-honors__photo">
                <CutImage src={cert.image} alt={cert.title} loading="lazy" />
              </Cut>
              <div className="sl-honors__text">
                <span className="sl-honors__step sl-t4">{index + 1}</span>
                <h3 className="sl-t5">{cert.title}</h3>
                <p className="sl-t7">{cert.issuer} · {cert.date}</p>
              </div>
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
