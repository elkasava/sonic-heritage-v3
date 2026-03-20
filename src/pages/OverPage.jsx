import { motion } from 'framer-motion';
import { fadeInUp } from '../motion/variants';

const milestones = [
  { year: '1998', title: 'Oprichting', desc: 'Traditional Records wordt opgericht in Paramaribo met de missie om Surinaamse muziek te documenteren en wereldwijd te verspreiden.' },
  { year: '2010', title: 'Digitale Transitie', desc: 'Het archief wordt gedigitaliseerd. Meer dan 500 uur aan opnamen worden bewaard voor toekomstige generaties.' },
  { year: '2020', title: 'Sonic Heritage Archief', desc: 'Launch van het digitale archief platform. Acht genres, tientallen artiesten, eeuwig bewaard.' },
  { year: '2024', title: 'Sonic Heritage V3', desc: 'De modernste versie van het platform. Framer Motion, GSAP animaties, en een nieuwe generatie luisteraars.' },
];

export default function OverPage() {
  return (
    <div style={{ paddingTop: '104px' }}>
      <section style={{
        position: 'relative', padding: '6rem 2rem 8rem',
        background: 'linear-gradient(to bottom, var(--heritage-charcoal), var(--heritage-black))',
        overflow: 'hidden', textAlign: 'center'
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/first.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.08 }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', margin: '0 auto' }}>
          <motion.p variants={fadeInUp} initial="hidden" animate="visible"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--heritage-ember)', marginBottom: '1.5rem' }}>
            Sinds 1998
          </motion.p>
          <motion.h1 variants={fadeInUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }}
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 8vw, 6rem)', color: 'var(--heritage-bone)', lineHeight: 1, marginBottom: '2rem', fontStyle: 'italic' }}>
            Over ons
          </motion.h1>
          <motion.p variants={fadeInUp} initial="hidden" animate="visible" transition={{ delay: 0.2 }}
            style={{ fontSize: '1.2rem', color: 'rgba(245,240,232,0.7)', lineHeight: 1.8 }}>
            Wij zijn de bewakers van het Surinaams muzikaal erfgoed. Elke plaat een verhaal. Elke release een herinnering die eeuwig bewaard blijft.
          </motion.p>
        </div>
      </section>

      <section style={{ padding: '6rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="section-eyebrow">Onze Missie</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: 'var(--heritage-bone)', marginBottom: '1.5rem' }}>Muziek als cultureel geheugen</h2>
            <p style={{ fontSize: '1rem', color: 'rgba(245,240,232,0.6)', lineHeight: 1.9, marginBottom: '1.25rem' }}>
              Traditional Records werd opgericht met een enkelvoudige, krachtige visie: de rijke muzikale tradities van Suriname bewaren, verspreiden en vieren. Van de spirituele klanken van Winti tot de dansbare ritmes van Kaseko en Kawina.
            </p>
            <p style={{ fontSize: '1rem', color: 'rgba(245,240,232,0.6)', lineHeight: 1.9 }}>
              Wij werken samen met artiesten, gemeenschappen en culturele organisaties om ervoor te zorgen dat deze unieke klanken niet verloren gaan. Ons archief groeit dagelijks en omvat inmiddels meer dan 26 officiële releases.
            </p>
          </motion.div>
          <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.15 }}
            style={{ aspectRatio: '4/5', borderRadius: '8px', overflow: 'hidden', background: 'var(--heritage-charcoal)' }}>
            <img src="/first.jpg" alt="Traditional Records" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }} />
          </motion.div>
        </div>
      </section>

      <section style={{ padding: '4rem 2rem 8rem', maxWidth: '900px', margin: '0 auto' }}>
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ marginBottom: '4rem' }}>
          <p className="section-eyebrow">Tijdlijn</p>
          <h2 className="section-title">Onze Geschiedenis</h2>
        </motion.div>
        <div style={{ position: 'relative', paddingLeft: '2rem' }}>
          <div style={{ position: 'absolute', left: '0', top: '0', bottom: '0', width: '1px', background: 'rgba(255,255,255,0.1)' }} />
          {milestones.map((m, i) => (
            <motion.div key={m.year} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              style={{ position: 'relative', marginBottom: '3.5rem', paddingLeft: '2rem' }}>
              <div style={{ position: 'absolute', left: '-2.45rem', top: '4px', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--heritage-ember)', border: '2px solid var(--heritage-black)' }} />
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em', color: 'var(--heritage-ember)', marginBottom: '0.5rem' }}>{m.year}</p>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--heritage-bone)', marginBottom: '0.75rem' }}>{m.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'rgba(245,240,232,0.55)', lineHeight: 1.8 }}>{m.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
