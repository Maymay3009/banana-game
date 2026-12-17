import React, { useEffect, useRef, useState } from 'react';
import type { CropRect } from '../data/gameData';

interface CroppedArtworkProps {
  crop: CropRect;
  className?: string;
  objectPosition?: string;
}

export const CroppedArtwork: React.FC<CroppedArtworkProps> = ({
  crop,
  className = '',
  objectPosition = 'center center',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let active = true;
    setStatus('loading');

    const img = new Image();
    img.src = crop.src;
    img.onload = () => {
      if (!active || !canvasRef.current) return;
      const canvas = canvasRef.current;
      canvas.width = crop.sw;
      canvas.height = crop.sh;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setStatus('error');
        return;
      }
      ctx.clearRect(0, 0, crop.sw, crop.sh);
      ctx.drawImage(
        img,
        crop.sx,
        crop.sy,
        crop.sw,
        crop.sh,
        0,
        0,
        crop.sw,
        crop.sh
      );
      setStatus('ready');
    };
    img.onerror = () => {
      if (!active) return;
      setStatus('error');
    };

    return () => {
      active = false;
    };
  }, [crop.src, crop.sx, crop.sy, crop.sw, crop.sh]);

  return (
    <div className={`relative overflow-hidden bg-[#f5e3a4] ${className}`}>
      {status === 'loading' && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#fbe9a6] to-[#e9c865] text-[#6b3c17] text-sm font-medium">
          กำลังโหลดภาพ...
        </div>
      )}
      {status === 'error' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#fbe9a6] to-[#e9c865] text-[#6b3c17]">
          <span className="text-sm font-semibold">{crop.alt}</span>
        </div>
      )}
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={crop.alt}
        style={{ objectPosition }}
        className={`w-full h-full object-cover block transition-opacity duration-200 ${
          status === 'ready' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
