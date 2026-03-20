import { motion } from 'framer-motion';
import { fadeInUp } from '../motion/variants';

const subjects = ['Algemene vraag', 'Sync licentie', 'Poku Lobi Club', 'Persvraag', 'Samenwerking', 'Anders'];

export default function ContactPage() {
  return (
    <div style={{ paddingTop: '104px' }}>
      <section style={{ padding: '4rem 2rem 6rem', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '5rem', alignItems: 'start' }}>
          <motion.div variants={fadeInUp} initial="hidden" animate="visible">
            <p className="section-eyebrow">Neem contact op</p>
            <h1 className="section-title" style={{ marginBottom: '2rem' }}>Contact</h1>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--heritage-ember)', marginBottom: '0.5rem' }}>Adres</p>
                <p style={{ color: 'rgba(245,240,232,0.6)', lineHeight: 1.8 }}>Traditional Records<br />Paramaribo, Suriname</p>
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--heritage-ember)', marginBottom: '0.5rem' }}>E-mail</p>
                <a href="mailto:info@traditionalrecords.sr" style={{ color: 'var(--heritage-bone)', textDecoration: 'none', fontSize: '0.9rem' }}>info@traditionalrecords.sr</a>
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--heritage-ember)', marginBottom: '1rem' }}>Socials</p>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  {[['Instagram', 'https://instagram.com'], ['Spotify', 'https://spotify.com'], ['Facebook', '#']].map(([name, url]) => (
                    <a key={name} href={url} target="_blank" rel="noopener noreferrer"
                      style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.5)', border: '1px solid rgba(255,255,255,0.1)', padding: '6px 14px', borderRadius: '20px', textDecoration: 'none', transition: 'all 0.2s' }}>
                      {name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} initial="hidden" animate="visible" transition={{ delay: 0.15 }}>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} onSubmit={e => e.preventDefault()}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                {[['Naam', 'text', 'Uw naam'], ['E-mail', 'email', 'uw@email.com']].map(([label, type, ph]) => (
                  <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--heritage-dust)' }}>{label}</label>
                    <input type={type} placeholder={ph} style={{ background: 'var(--heritage-charcoal)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', padding: '12px 16px', color: 'var(--heritage-bone)', fontSize: '0.9rem', outline: 'none', fontFamily: 'var(--font-body)' }} />
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--heritage-dust)' }}>Onderwerp</label>
                <select style={{ background: 'var(--heritage-charcoal)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', padding: '12px 16px', color: 'var(--heritage-bone)', fontSize: '0.9rem', outline: 'none', fontFamily: 'var(--font-body)' }}>
                  {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--heritage-dust)' }}>Bericht</label>
                <textarea rows={6} placeholder="Uw bericht..." style={{ background: 'var(--heritage-charcoal)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', padding: '12px 16px', color: 'var(--heritage-bone)', fontSize: '0.9rem', outline: 'none', resize: 'vertical', fontFamily: 'var(--font-body)' }} />
              </div>
              <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', padding: '14px 32px' }}>Verstuur bericht</button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
