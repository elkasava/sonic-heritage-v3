import { motion } from 'framer-motion';
import { modalOverlay, modalContent } from '../../motion/variants';

export default function ReleaseModal({ release, onClose }) {
  return (
    <motion.div
      className="modal-overlay"
      variants={modalOverlay}
      initial="hidden"
      animate="visible"
      exit="exit"
      onClick={onClose}
    >
      <motion.div
        className="modal-content"
        variants={modalContent}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={e => e.stopPropagation()}
        style={{ position: 'relative' }}
      >
        <motion.div className="modal-artwork" layoutId={`card-${release.id}`}>
          <img
            src={release.img.startsWith('http') ? release.img : `/${release.img}`}
            alt={release.title}
          />
        </motion.div>
        <div className="modal-info">
          <p className="modal-genre">{release.genres.join(' · ')}</p>
          <h2 className="modal-title">{release.title}</h2>
          <p className="modal-artist">{release.artist}</p>
          <p className="modal-desc">{release.desc}</p>
          <p className="modal-price">€{release.price.toFixed(2)}</p>
          <div className="modal-actions">
            <button className="btn-primary">In winkelwagen</button>
            <a
              href={release.spotify}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Op Spotify ↗
            </a>
          </div>
        </div>
        <button className="modal-close" onClick={onClose}>✕</button>
      </motion.div>
    </motion.div>
  );
}
