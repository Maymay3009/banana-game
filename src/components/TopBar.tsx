import React from 'react';
import { Volume2, VolumeX, Map } from 'lucide-react';

interface TopBarProps {
  currentStage?: number; // 1..6 when inside stage/cutscene/certificate
  score: number;
  maxScore?: number;
  muted: boolean;
  onToggleMute: () => void;
  onGoToMap?: () => void;
  showMapButton?: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentStage,
  score,
  maxScore = 60,
  muted,
  onToggleMute,
  onGoToMap,
  showMapButton = false,
}) => {
  const pct = Math.min(100, Math.max(0, Math.round((score / maxScore) * 100)));

  return (
    <header className="w-full bg-[#6b3c17] border-b-[5px] border-[#dfad35] px-4 sm:px-8 py-2.5 text-white shrink-0">
      <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-4">
        {/* Left: Brand */}
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-lg sm:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0">
            Banana Honey Adventure
          </span>
        </div>

        {/* Center: Stage Indicator (matching Canva green pill in stage screens) */}
        <div className="flex items-center justify-center">
          {currentStage !== undefined && (
            <div className="bg-[#348036] text-white font-semibold text-sm sm:text-base px-5 py-1.5 rounded-full whitespace-nowrap shrink-0 shadow-sm">
              ด่านที่ {currentStage} / 6
            </div>
          )}
        </div>

        {/* Right: Score meter & clean utility buttons */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {showMapButton && onGoToMap && (
            <button
              type="button"
              onClick={onGoToMap}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#4a280e] hover:bg-[#593112] text-[#fde58e] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="กลับไปหน้าแผนที่ 6 ด่าน"
            >
              <Map className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">แผนที่</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'เปิดเสียง' : 'ปิดเสียง'}
            className="p-2 rounded-full bg-[#4a280e] hover:bg-[#593112] text-[#fde58e] transition-colors shrink-0 cursor-pointer"
            title={muted ? 'เปิดเสียงประกอบ' : 'ปิดเสียงประกอบ'}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <div className="flex flex-col items-end min-w-[110px] sm:min-w-[180px]">
            <div className="w-full h-3.5 bg-[#3c200b] rounded-full overflow-hidden p-[2px]">
              <div
                className="h-full bg-[#f4ba3f] rounded-full transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-white mt-0.5 tabular-nums whitespace-nowrap">
              คะแนน {score}/{maxScore}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
