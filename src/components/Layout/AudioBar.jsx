import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';

export default function AudioBar({ track, onClose }) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);
  const audioRef = useRef();
  const barsRef = useRef([]);

  useEffect(() => {
    if (playing) {
      barsRef.current.forEach((bar, i) => {
        if (!bar) return;
        gsap.to(bar, {
          scaleY: 0.3 + Math.random() * 0.7,
          duration: 0.3 + Math.random() * 0.4,
          repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * 0.05,
        });
      });
    } else {
      barsRef.current.forEach(bar => {
        if (!bar) return;
        gsap.killTweensOf(bar);
        gsap.to(bar, { scaleY: 0.3, duration: 0.3 });
      });
    }
  }, [playing]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !track?.preview) return;
    audio.src = track.preview;
    audio.play().then(() => setPlaying(true)).catch(() => {});
    const update = () => {
      setCurrentTime(audio.currentTime);
      setProgress((audio.currentTime / (audio.duration || 30)) * 100);
    };
    audio.addEventListener('timeupdate', update);
    audio.addEventListener('loadedmetadata', () => setDuration(audio.duration));
    return () => { audio.removeEventListener('timeupdate', update); audio.pause(); };
  }, [track]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (playing) { audio.pause(); setPlaying(false); }
    else { audio.play(); setPlaying(true); }
  };

  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const barCount = 20;

  return (
    <div className="audio-bar">
      <audio ref={audioRef} />
      {track?.img && (
        <img className="audio-thumb"
          src={track.img.startsWith('http') ? track.img : `/${track.img}`} alt="" />
      )}
      <div className="audio-meta">
        <span className="audio-title">{track?.title || '—'}</span>
        <span className="audio-artist">{track?.artist || '—'}</span>
      </div>
      <div className="audio-controls">
        <button className={`audio-ctrl-btn play`} onClick={togglePlay} aria-label="Play/Pause">
          {playing ? '⏸' : '▶'}
        </button>
        <button className="audio-ctrl-btn" onClick={onClose} aria-label="Sluiten">✕</button>
      </div>
      <div className="audio-progress-wrap">
        <div className="waveform-bars">
          {Array.from({ length: barCount }).map((_, i) => (
            <div key={i} ref={el => barsRef.current[i] = el} className="waveform-bar"
              style={{ height: `${8 + Math.random() * 16}px`, transformOrigin: 'bottom' }} />
          ))}
        </div>
        <div className="audio-progress-track" onClick={e => {
          const rect = e.currentTarget.getBoundingClientRect();
          const pct = (e.clientX - rect.left) / rect.width;
          audioRef.current.currentTime = pct * duration;
        }}>
          <div className="audio-progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
      <span className="audio-time">{fmt(currentTime)} / {fmt(duration)}</span>
    </div>
  );
}
