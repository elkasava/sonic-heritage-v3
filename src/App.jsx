import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Navbar from './components/Layout/Navbar';
import TickerBar from './components/Layout/TickerBar';
import Footer from './components/Layout/Footer';
import AudioBar from './components/Layout/AudioBar';
import HomePage from './pages/HomePage';
import ReleasesPage from './pages/ReleasesPage';
import ArtistenPage from './pages/ArtistenPage';
import MerchPage from './pages/MerchPage';
import SyncPage from './pages/SyncPage';
import OverPage from './pages/OverPage';
import ContactPage from './pages/ContactPage';
import PokuLobiPage from './pages/PokuLobiPage';
import './styles/global.css';
import './styles/components.css';

export default function App() {
  const [audioTrack, setAudioTrack] = useState(null);

  return (
    <BrowserRouter>
      <Navbar />
      <TickerBar />
      <main style={{ paddingBottom: audioTrack ? '72px' : 0 }}>
        <Routes>
          <Route path="/" element={<HomePage onPlay={setAudioTrack} />} />
          <Route path="/releases" element={<ReleasesPage onPlay={setAudioTrack} />} />
          <Route path="/artiesten" element={<ArtistenPage />} />
          <Route path="/merch" element={<MerchPage />} />
          <Route path="/sync" element={<SyncPage />} />
          <Route path="/over" element={<OverPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/poku-lobi" element={<PokuLobiPage />} />
        </Routes>
      </main>
      <Footer />
      {audioTrack && (
        <AudioBar track={audioTrack} onClose={() => setAudioTrack(null)} />
      )}
    </BrowserRouter>
  );
}
