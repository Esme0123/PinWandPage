import { useState } from 'react';

const PHOTOS = {
  esmeralda: {
    src: '/images/esmeralda.png',
    path: 'public/images/esmeralda.png',
    initial: 'E',
  },
  mau: {
    src: '/images/mau.png',
    path: 'public/images/mau.png',
    initial: 'M',
  },
  pablito: {
    src: '/images/pablito.png',
    path: 'public/images/pablito.png',
    initial: 'P',
  },
};

export default function TeamPhoto({
  person = 'esmeralda',
  className = '',
  showLabel = true,
  initialClassName = 'text-3xl sm:text-4xl',
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const photo = PHOTOS[person] ?? PHOTOS.esmeralda;
  const showFallback = !loaded || failed;

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-full bg-[#f1e3c4] ${className}`}
    >
      {!failed && (
        <img
          src={photo.src}
          alt={`Foto de ${person}`}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}

      {showFallback && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#f1e3c4] text-center text-plum/70">
          <span className={`font-display font-semibold leading-none ${initialClassName}`}>
            {photo.initial}
          </span>
          {showLabel && (
            <span className="mt-1 max-w-[88%] break-all font-mono text-[5.5px] leading-tight text-plum/40 sm:text-[6.5px]">
              {photo.path}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
