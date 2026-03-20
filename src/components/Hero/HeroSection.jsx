import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { heroTitle, heroLetter, fadeInUp, easeHeroLong } from '../../motion/variants';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const bgRef = useRef();
  const sectionRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 25,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  const heritageLetters = 'HERITAGE'.split('');

  return (
    <section className="hero-section" ref={sectionRef}>
      <div className="hero-bg" ref={bgRef} />
      <div className="hero-content">
        <motion.p
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: easeHeroLong }}
        >
          Traditional Records — Surinaams Muziekarchief
        </motion.p>
        <div className="hero-title">
          <motion.span
            className="hero-sonic"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.4, delay: 0.4, ease: easeHeroLong }}
          >
            Sonic
          </motion.span>
          <motion.div className="hero-heritage" variants={heroTitle} initial="hidden" animate="visible">
            {heritageLetters.map((l, i) => (
              <motion.span key={i} variants={heroLetter}>{l}</motion.span>
            ))}
          </motion.div>
        </div>
        <motion.p
          className="hero-subtitle"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.2 }}
        >
          26 releases. 12 artiesten. Eeuwig archief.
        </motion.p>
        <motion.a
          href="/releases"
          className="hero-cta"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.6 }}
        >
          Ontdek het archief
        </motion.a>
      </div>
      <div className="hero-scroll">
        <span>SCROLL</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  );
}
