import { MOCK_DB } from '../data/db';
import { motion } from 'framer-motion';
import { cardVariants } from '../motion/variants';

export default function ArtistenPage() {
  return (
    <section style={{ padding: '8rem 2rem 6rem', maxWidth: '1400px', margin: '0 auto' }}>
      <div className="section-header">
        <p className="section-eyebrow">De makers</p>
        <h1 className="section-title">Artiesten</h1>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
        {MOCK_DB.artists.map((a, i) => (
          <motion.div key={a.id}
            variants={cardVariants} custom={i}
            initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover="hover"
            style={{ background: 'var(--heritage-charcoal)', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer' }}
          >
            <div style={{ aspectRatio: '3/4', overflow: 'hidden', background: 'var(--heritage-smoke)' }}>
              <img src={`/${a.img}`} alt={a.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ padding: '1.5rem' }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', color: 'var(--heritage-ember)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>{a.genre} · {a.origin}</p>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--heritage-bone)', marginBottom: '0.75rem' }}>{a.name}</h3>
              <p style={{ fontSize: '0.875rem', color: 'rgba(245,240,232,0.5)', lineHeight: 1.7 }}>{a.bio}</p>
              {a.active && (
                <span style={{ display: 'inline-block', marginTop: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.1em', color: 'var(--heritage-palm)', border: '1px solid var(--heritage-palm)', padding: '3px 10px', borderRadius: '20px' }}>
                  ACTIEF
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
