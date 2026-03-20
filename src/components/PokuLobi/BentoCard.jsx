import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';

const ICONS = {
  music: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 40V18l24-6v22"/>
      <circle cx="9" cy="40" r="5"/>
      <circle cx="33" cy="34" r="5"/>
    </svg>
  ),
  diamond: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="24,4 44,20 24,44 4,20"/>
    </svg>
  ),
  star: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="24,4 30,18 46,18 33,28 38,44 24,34 10,44 15,28 2,18 18,18"/>
    </svg>
  ),
  wave: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 24c4-8 8-8 12 0s8 8 12 0 8-8 12 0"/>
    </svg>
  ),
};

export default function BentoCard({ title, text, icon = 'music', large }) {
  const ref = useRef();
  const svgRef = useRef();
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!isInView || !svgRef.current) return;
    const paths = svgRef.current.querySelectorAll('path, polygon, circle');
    paths.forEach(path => {
      const length = path.getTotalLength ? path.getTotalLength() : 100;
      gsap.fromTo(path,
        { strokeDasharray: length, strokeDashoffset: length },
        { strokeDashoffset: 0, duration: 1.2, ease: 'power2.out', delay: 0.2 }
      );
    });
  }, [isInView]);

  return (
    <motion.div
      ref={ref}
      className={`bento-card ${large ? 'large' : ''}`}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
    >
      <div className="bento-icon" ref={svgRef}>
        {ICONS[icon]}
      </div>
      <h3 className="bento-card-title">{title}</h3>
      <p className="bento-card-text">{text}</p>
    </motion.div>
  );
}
