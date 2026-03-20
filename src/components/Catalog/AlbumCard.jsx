import { motion } from 'framer-motion';
import { cardVariants } from '../../motion/variants';

export default function AlbumCard({ release, index, onOpen }) {
  const scarcityClass =
    release.scarcity === 'UITVERKOCHT' ? 'sold-out' :
    release.scarcity === 'OUT OF PRINT' ? 'out-of-print' : '';

  return (
    <motion.div
      className="album-card"
      layoutId={`card-${release.id}`}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover="hover"
      custom={index}
      onClick={() => onOpen(release)}
    >
      <div className="album-card-artwork">
        <img
          src={release.img.startsWith('http') ? release.img : `/${release.img}`}
          alt={release.title}
          loading="lazy"
        />
        <div className="album-card-overlay">
          <button className="play-btn" aria-label="Preview">▶</button>
        </div>
        {release.scarcity && (
          <span className={`scarcity-badge ${scarcityClass}`}>{release.scarcity}</span>
        )}
      </div>
      <div className="album-card-info">
        <p className="album-card-artist">{release.artist}</p>
        <p className="album-card-title">{release.title}</p>
        <p className="album-card-price">€{release.price.toFixed(2)}</p>
      </div>
    </motion.div>
  );
}
