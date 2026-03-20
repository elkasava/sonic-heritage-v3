import { MOCK_DB } from '../data/db';
import { motion } from 'framer-motion';
import { cardVariants } from '../motion/variants';

export default function MerchPage() {
  return (
    <section style={{ padding: '8rem 2rem 6rem', maxWidth: '1400px', margin: '0 auto' }}>
      <div className="section-header">
        <p className="section-eyebrow">Official Store</p>
        <h1 className="section-title">Merchandise</h1>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
        {MOCK_DB.merch.map((item, i) => (
          <motion.div key={item.id}
            variants={cardVariants} custom={i}
            initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover="hover"
            style={{ background: 'var(--heritage-charcoal)', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer', position: 'relative' }}
          >
            {item.badge && (
              <span style={{
                position: 'absolute', top: '1rem', left: '1rem',
                fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.1em',
                padding: '4px 10px', borderRadius: '2px', zIndex: 1, textTransform: 'uppercase',
                background: item.badge === 'LIMITED' ? 'var(--heritage-gold)' : item.badge === 'SOLD OUT' ? 'transparent' : 'var(--heritage-ember)',
                border: item.badge === 'SOLD OUT' ? '1px solid var(--heritage-dust)' : 'none',
                color: item.badge === 'LIMITED' ? 'var(--heritage-black)' : item.badge === 'SOLD OUT' ? 'var(--heritage-dust)' : 'white',
              }}>
                {item.badge}
              </span>
            )}
            <div style={{ aspectRatio: '1/1', overflow: 'hidden', background: 'var(--heritage-smoke)' }}>
              <img src={`/${item.img}`} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ padding: '1.25rem' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--heritage-bone)', marginBottom: '0.5rem' }}>{item.title}</h3>
              <p style={{ fontSize: '0.8rem', color: 'rgba(245,240,232,0.5)', marginBottom: '1rem' }}>{item.desc}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', color: 'var(--heritage-gold)' }}>€{item.price.toFixed(2)}</span>
                <button className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.8rem' }}>Kopen</button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
