import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MOCK_DB } from '../../data/db';
import AlbumCard from './AlbumCard';
import ReleaseModal from './ReleaseModal';

const GENRES = ['ALLES', 'WINTI', 'KASEKO', 'KAWINA', 'DANCEHALL', 'REGGAE', 'GOSPEL', 'ZOUK', 'GROOT BAZUIN'];

export default function CatalogGrid({ limit }) {
  const [activeGenre, setActiveGenre] = useState('ALLES');
  const [selectedRelease, setSelectedRelease] = useState(null);

  const filtered = activeGenre === 'ALLES'
    ? MOCK_DB.releases
    : MOCK_DB.releases.filter(r => r.genres.includes(activeGenre));

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      <div className="filter-tabs">
        {GENRES.map(g => (
          <button
            key={g}
            className={`filter-tab ${activeGenre === g ? 'active' : ''}`}
            onClick={() => setActiveGenre(g)}
          >
            {g}
          </button>
        ))}
      </div>
      <motion.div className="releases-grid" layout>
        <AnimatePresence mode="popLayout">
          {displayed.map((r, i) => (
            <AlbumCard key={r.id} release={r} index={i} onOpen={setSelectedRelease} />
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {selectedRelease && (
          <ReleaseModal release={selectedRelease} onClose={() => setSelectedRelease(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
