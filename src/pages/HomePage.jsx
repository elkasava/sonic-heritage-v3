import HeroSection from '../components/Hero/HeroSection';
import CatalogGrid from '../components/Catalog/CatalogGrid';
import PokuLobiSection from '../components/PokuLobi/PokuLobiSection';
import { MOCK_DB } from '../data/db';
import { motion } from 'framer-motion';
import { fadeInUp } from '../motion/variants';

const stats = [['26', 'RELEASES'], ['12', 'ARTIESTEN'], ['8', 'GENRES'], ['3', 'LANDEN']];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div style={{ background: 'var(--heritage-charcoal)', borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '1.5rem 2rem', display: 'flex', justifyContent: 'center', gap: '4rem', flexWrap: 'wrap' }}>
        {stats.map(([n, l]) => (
          <div key={l} style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--heritage-ember)' }}>{n}</p>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--heritage-dust)' }}>{l}</p>
          </div>
        ))}
      </div>
      <section className="catalog-section">
        <div className="section-header">
          <p className="section-eyebrow">Het Archief</p>
          <h2 className="section-title">Recente Releases</h2>
        </div>
        <CatalogGrid limit={8} />
      </section>
      <section style={{ padding: '4rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
        <div className="section-header">
          <p className="section-eyebrow">Agenda</p>
          <h2 className="section-title">Aankomende Events</h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: 'rgba(255,255,255,0.06)' }}>
          {MOCK_DB.events.map((e, i) => (
            <motion.a key={i} href={e.link}
              variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              style={{ display: 'grid', gridTemplateColumns: '80px 1fr auto', alignItems: 'center', padding: '1.5rem 2rem', background: 'var(--heritage-charcoal)', textDecoration: 'none', gap: '2rem', transition: 'background 0.2s' }}
            >
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--heritage-ember)', lineHeight: 1 }}>{e.day}</p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.15em', color: 'var(--heritage-dust)' }}>{e.month} {e.year}</p>
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--heritage-bone)' }}>{e.artist}</p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--heritage-dust)', letterSpacing: '0.1em' }}>{e.venue} — {e.city}</p>
              </div>
              <span style={{ color: 'var(--heritage-ember)', fontSize: '1.2rem' }}>→</span>
            </motion.a>
          ))}
        </div>
      </section>
      <PokuLobiSection />
    </>
  );
}
