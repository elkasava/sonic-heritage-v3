import { motion } from 'framer-motion';
import { fadeInUp } from '../../motion/variants';
import BentoCard from './BentoCard';

const tiers = [
  {
    name: 'BASIS', price: '9,99', period: '/maand',
    features: ['Early access releases', 'Digitale downloads', 'Nieuwsbrief'],
  },
  {
    name: 'HERITAGE', price: '19,99', period: '/maand', featured: true,
    features: ['Alles van Basis', 'Exclusieve vinyl korting', 'Backstage toegang', 'Archief streaming'],
  },
  {
    name: 'PATRON', price: '49,99', period: '/maand',
    features: ['Alles van Heritage', 'Jaarlijkse gesigneerde vinyl', 'VIP events', 'Naam in credits'],
  },
];

export default function PokuLobiSection() {
  return (
    <section className="poku-section">
      <div className="poku-header">
        <motion.p className="poku-eyebrow" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          Exclusief lidmaatschap
        </motion.p>
        <motion.h2 className="poku-title" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          Poku Lobi Club
        </motion.h2>
      </div>
      <div className="bento-grid">
        <BentoCard large title="Early Access" text="Als eerste nieuwe releases ontvangen, voor de rest van de wereld." icon="music" />
        <BentoCard title="Exclusieve Vinyl" text="Limited edition persingen alleen voor leden." icon="diamond" />
        <BentoCard title="Backstage Toegang" text="Exclusieve concerttickets en meet & greets." icon="star" />
        <BentoCard title="Archief Streaming" text="Onbeperkt streamen van het volledige archief." icon="wave" />
        <BentoCard large title="Surinaams Cultureel Erfgoed" text="Draag bij aan het bewaren van unieke muzikale tradities voor toekomstige generaties. Jouw lidmaatschap financiert directe archivering." icon="music" />
      </div>
      <div className="poku-pricing">
        {tiers.map(tier => (
          <div key={tier.name} className={`poku-tier ${tier.featured ? 'featured' : ''}`}>
            <p className="poku-tier-name">{tier.name}</p>
            <p className="poku-tier-price">€{tier.price}<span>{tier.period}</span></p>
            <ul className="poku-tier-features">
              {tier.features.map(f => <li key={f}>✓ {f}</li>)}
            </ul>
            <button className="btn-gold">Word lid</button>
          </div>
        ))}
      </div>
    </section>
  );
}
