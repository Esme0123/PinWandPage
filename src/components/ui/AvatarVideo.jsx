import { useState } from 'react';

const VIDEOS = {
  esmeralda: { src: '/videos/esmeralda.mp4', initial: 'E' },
  mau: { src: '/videos/mau.mp4', initial: 'M' },
  pablito: { src: '/videos/pablito.mp4', initial: 'P' },
};

export default function AvatarVideo({
  person = 'esmeralda',
  className = '',
  showLabel = true,
  initialClassName = 'text-3xl sm:text-4xl',
}) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const video = VIDEOS[person] ?? VIDEOS.esmeralda;

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-full bg-[#f1e3c4] ${className}`}
    >
      {!failed && (
        <video
          src={video.src}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label={`Avatar animado de ${person}`}
          onCanPlay={() => setReady(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-300 ${ready ? 'opacity-100' : 'opacity-0'}`}
        />
      )}

      {(!ready || failed) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#f1e3c4] text-center text-plum/70">
          <span className={`font-display font-semibold leading-none ${initialClassName}`}>
            {video.initial}
          </span>
          {showLabel && failed && (
            <span className="mt-1 max-w-[90%] break-all font-mono text-[5.5px] leading-tight text-plum/40 sm:text-[6.5px]">
              video: {video.src}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
