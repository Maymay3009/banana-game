import React, { useState } from 'react';
import type { ParsedVideoPlayback } from '../utils/videoStorage';

interface CutscenePlayerProps {
  playback: ParsedVideoPlayback;
  autoPlay?: boolean;
  className?: string;
}

export const CutscenePlayer: React.FC<CutscenePlayerProps> = ({
  playback,
  autoPlay = true,
  className = '',
}) => {
  const [videoError, setVideoError] = useState(false);

  if (playback.mode === 'iframe') {
    return (
      <iframe
        key={playback.src}
        src={playback.src}
        title="วิดีโอคั่นระหว่างด่าน"
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        className={`w-full h-full border-0 bg-black ${className}`}
      />
    );
  }

  if (videoError) {
    return (
      <div
        className={`w-full h-full bg-[#241306] text-[#fde58e] flex flex-col items-center justify-center p-6 text-center gap-2 ${className}`}
      >
        <p className="font-bold text-base">ไม่สามารถเล่นไฟล์วิดีโอนี้ได้ในเบราว์เซอร์</p>
        <p className="text-xs sm:text-sm text-[#f7e7c4]">
          แนะนำให้ใช้ไฟล์ .mp4 (H.264) หรือ .webm หรือวางลิงก์จาก Google Drive / YouTube / Canva
        </p>
      </div>
    );
  }

  return (
    <video
      key={playback.src}
      src={playback.src}
      controls
      autoPlay={autoPlay}
      playsInline
      onError={() => setVideoError(true)}
      className={`w-full h-full object-contain bg-black ${className}`}
    />
  );
};
