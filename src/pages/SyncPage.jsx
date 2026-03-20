import { motion } from 'framer-motion';
import { fadeInUp, cardVariants } from '../motion/variants';

const tiers = [
  { name: 'Standard', price: '150', uses: 'Online / Social media', features: ['1 track gebruik', 'Online platforms', '1 jaar licentie', 'Geen broadcast'], highlight: false },
  { name: 'Premium', price: '500', uses: 'Film / Documentaire', features: ['Meerdere tracks', 'Film & documentaire', '3 jaar licentie', 'Festival screening'], highlight: true },
  { name: 'Broadcast', price: '2000', uses: 'TV / Radio / Reclame', features: ['Onbeperkt gebruik', 'Broadcast rechten', 'Wereldwijd', 'Commercieel gebruik'], highlight: false },
];

export default function SyncPage() {
  return (
    <div style={{ paddingTop: '104px' }}>
      <section style={{ padding: '4rem 2rem 6rem', maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <p className="section-eyebrow">Muziek Licenties</p>
          <h1 className="section-title" style={{ marginBottom: '1.5rem' }}>Sync Licenties</h1>
          <p style={{ fontSize: '1.1rem', color: 'rgba(245,240,232,0.6)', maxWidth: '600px', lineHeight: 1.8 }}>
            Gebruik authentieke Surinaamse muziek in uw productie. Van online content tot broadcast — wij bieden flexibele licenties voor elk gebruik.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '4rem' }}>
          {tiers.map((tier, i) => (
            <motion.div key={tier.name}
              variants={cardVariants} custom={i}
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              style={{
                background: tier.highlight ? 'rgba(232,77,26,0.08)' : 'var(--heritage-charcoal)',
                border: `1px solid ${tier.highlight ? 'var(--heritage-ember)' : 'rgba(255,255,255,0.08)'}`,
                borderRadius: '8px', padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1rem'
              }}
            >
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--heritage-ember)' }}>{tier.name}</p>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--heritage-bone)', lineHeight: 1 }}>€{tier.price}</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--heritage-dust)' }}>{tier.uses}</p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.5rem' }}>
                {tier.features.map(f => (
                  <li key={f} style={{ fontSize: '0.875rem', color: 'rgba(245,240,232,0.6)', display: 'flex', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--heritage-ember)' }}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <button className="btn-primary" style={{ marginTop: 'auto' }}>Licentie aanvragen</button>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ padding: '4rem 2rem', background: 'var(--heritage-charcoal)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="section-eyebrow">Documentatie</p>
            <h2 className="section-title" style={{ marginBottom: '2rem' }}>Cuesheet & Licentievoorwaarden</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {['Cuesheet aanleveren', 'Gebruiksrecht', 'Morele rechten'].map((item, i) => (
              <motion.div key={item} variants={cardVariants} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }}
                style={{ padding: '2rem', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--heritage-bone)', marginBottom: '1rem' }}>{item}</h3>
                <p style={{ fontSize: '0.875rem', color: 'rgba(245,240,232,0.5)', lineHeight: 1.7 }}>
                  {i === 0 && 'Na gebruik dient een volledige cuesheet te worden aangeleverd met tijdcodes, duur en gebruikstype per track.'}
                  {i === 1 && 'Het gebruiksrecht is niet-exclusief tenzij anders overeengekomen. Sublicentiëring is niet toegestaan zonder schriftelijke toestemming.'}
                  {i === 2 && 'De naam van de artiest dient altijd te worden vermeld. Wijzigingen aan de muziek zijn alleen toegestaan na expliciete goedkeuring.'}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '6rem 2rem', maxWidth: '700px', margin: '0 auto' }}>
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <p className="section-eyebrow">Contact</p>
          <h2 className="section-title" style={{ marginBottom: '2.5rem' }}>Licentie Aanvragen</h2>
        </motion.div>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} onSubmit={e => e.preventDefault()}>
          {[['Naam', 'text', 'Uw naam'], ['E-mail', 'email', 'uw@email.com'], ['Project', 'text', 'Naam van uw project']].map(([label, type, placeholder]) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--heritage-dust)' }}>{label}</label>
              <input type={type} placeholder={placeholder} style={{ background: 'var(--heritage-charcoal)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', padding: '12px 16px', color: 'var(--heritage-bone)', fontSize: '0.9rem', outline: 'none', fontFamily: 'var(--font-body)' }} />
            </div>
          ))}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--heritage-dust)' }}>Bericht</label>
            <textarea rows={5} placeholder="Beschrijf uw project en het gewenste gebruik..." style={{ background: 'var(--heritage-charcoal)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', padding: '12px 16px', color: 'var(--heritage-bone)', fontSize: '0.9rem', outline: 'none', resize: 'vertical', fontFamily: 'var(--font-body)' }} />
          </div>
          <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', padding: '14px 32px' }}>Verstuur aanvraag</button>
        </form>
      </section>
    </div>
  );
}
