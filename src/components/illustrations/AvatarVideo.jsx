import { useState } from 'react';
import TeamAvatar from './TeamAvatar';

const VIDEO_SOURCES = {
  esmeralda: '/videos/esmeralda.mp4',
  pablito: '/videos/pablito.mp4',
  mau: '/videos/mau.mp4',
};

export default function AvatarVideo({ person = 'esmeralda', className = '', poster }) {
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const src = VIDEO_SOURCES[person] ?? `/videos/${person}.mp4`;

  return (
    <div className={`relative overflow-hidden rounded-full bg-mauve/25 ${className}`}>
      <TeamAvatar person={person} className="absolute inset-0 h-full w-full translate-y-1" />
      {!failed && (
        <video
          src={src}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={poster}
          onCanPlay={() => setReady(true)}
          onPlaying={() => setReady(true)}
          onError={() => setFailed(true)}
          aria-label={`Video de ${person}`}
          className={`relative z-10 h-full w-full rounded-full object-cover transition-opacity duration-500 ${
            ready ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
