import React from 'react';
import { Check, Award } from 'lucide-react';
import { STAGES, STATIC_ARTWORKS } from '../data/gameData';
import { CroppedArtwork } from './CroppedArtwork';

interface MapScreenProps {
  playerName: string;
  score: number;
  completedStages: Record<number, { selectedIndex: number; isCorrect: boolean }>;
  nextUnlockedStage: number;
  onSelectStage: (stageId: number) => void;
  onOpenRules: () => void;
  onOpenCertificate: () => void;
}

export const MapScreen: React.FC<MapScreenProps> = ({
  playerName,
  score,
  completedStages,
  nextUnlockedStage,
  onSelectStage,
  onOpenRules,
  onOpenCertificate,
}) => {
  const allCompleted = STAGES.every((s) => Boolean(completedStages[s.id]));
  const pct = Math.min(100, Math.round((score / 60) * 100));

  // Zigzag layout matching Slide 2 ("แผนที่ผจญภัย 6 ด่าน"):
  // 1 (top-left), 2 (bottom-mid-left), 3 (top-mid), 4 (bottom-mid-right), 5 (top-right), 6 (bottom-right)
  const nodePositions: Array<{ id: number; x: number; y: number }> = [
    { id: 1, x: 110, y: 120 },
    { id: 2, x: 265, y: 270 },
    { id: 3, x: 430, y: 120 },
    { id: 4, x: 590, y: 270 },
    { id: 5, x: 750, y: 120 },
    { id: 6, x: 750, y: 390 },
  ];

  return (
    <div className="flex-1 w-full canva-sky-bg flex flex-col justify-between py-6 px-4 sm:px-8">
      <div className="max-w-[1280px] w-full mx-auto flex-1 flex flex-col justify-center">
        {/* Heading */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#6b3c17] leading-tight">
            แผนที่ผจญภัย 6 ด่าน
          </h1>
          <p className="text-base sm:text-lg text-[#4e3015] mt-1.5">
            {playerName ? `ผู้กล้า: ${playerName} · ` : ''}เลือกด่านเพื่อเริ่มภารกิจ ผ่านครบทุกด่านเพื่อรับใบประกาศ
          </p>
        </div>

        {/* Main Split: Left Character Card + Right 6-Stage Zigzag Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Character Frame */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="w-full max-w-[330px] aspect-[325/406] rounded-[24px] border-[6px] border-[#dfad35] overflow-hidden shadow-lg bg-[#fff6d6]">
              <CroppedArtwork crop={STATIC_ARTWORKS.map} className="w-full h-full" />
            </div>
          </div>

          {/* Right Map Path */}
          <div className="lg:col-span-8 flex flex-col items-center">
            <div className="relative w-full max-w-[860px]">
              {/* SVG Dashed Connecting Lines */}
              <svg
                viewBox="0 0 860 470"
                className="w-full h-auto hidden md:block select-none"
                aria-hidden="true"
              >
                {nodePositions.slice(0, -1).map((pos, i) => {
                  const next = nodePositions[i + 1];
                  return (
                    <line
                      key={pos.id}
                      x1={pos.x}
                      y1={pos.y}
                      x2={next.x}
                      y2={next.y}
                      stroke="#dfad35"
                      strokeWidth="10"
                      strokeDasharray="18 16"
                      strokeLinecap="round"
                    />
                  );
                })}
              </svg>

              {/* Desktop Positioned Stage Nodes */}
              <div className="hidden md:block absolute inset-0">
                {nodePositions.map((pos) => {
                  const stage = STAGES.find((s) => s.id === pos.id)!;
                  const done = completedStages[stage.id];
                  const isCurrent = !done && stage.id === nextUnlockedStage;
                  const isUnlocked = Boolean(done) || stage.id <= nextUnlockedStage;

                  return (
                    <div
                      key={stage.id}
                      style={{
                        left: `${(pos.x / 860) * 100}%`,
                        top: `${(pos.y / 470) * 100}%`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                    >
                      <button
                        type="button"
                        disabled={!isUnlocked}
                        onClick={() => onSelectStage(stage.id)}
                        className={`w-[96px] h-[96px] lg:w-[108px] lg:h-[108px] rounded-full border-[5px] border-[#6b3c17] flex flex-col items-center justify-center font-extrabold text-3xl lg:text-4xl shadow-md transition-transform duration-150 ${
                          done
                            ? 'bg-[#348036] text-white hover:scale-105 cursor-pointer'
                            : isCurrent
                            ? 'bg-[#f6ba3d] text-[#3d210b] ring-4 ring-[#f6ba3d]/45 hover:scale-105 cursor-pointer'
                            : isUnlocked
                            ? 'bg-[#f6ba3d] text-[#3d210b] hover:scale-105 cursor-pointer'
                            : 'bg-[#e6cf8b] text-[#7a5a32] opacity-75 cursor-not-allowed'
                        }`}
                        title={
                          isUnlocked
                            ? `เริ่ม${stage.title}`
                            : `กรุณาผ่านด่านที่ ${stage.id - 1} ก่อน`
                        }
                      >
                        <span>{stage.id}</span>
                        {done && <Check className="w-5 h-5 mt-0.5 stroke-[3]" />}
                      </button>
                      <span className="mt-2 text-sm lg:text-base font-bold text-[#4d290d] whitespace-nowrap">
                        {stage.mapLabel}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Mobile / Small Tablet Responsive Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:hidden">
                {STAGES.map((stage) => {
                  const done = completedStages[stage.id];
                  const isCurrent = !done && stage.id === nextUnlockedStage;
                  const isUnlocked = Boolean(done) || stage.id <= nextUnlockedStage;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      disabled={!isUnlocked}
                      onClick={() => onSelectStage(stage.id)}
                      className={`p-4 rounded-2xl border-4 border-[#6b3c17] flex flex-col items-center justify-center gap-1.5 transition-transform ${
                        done
                          ? 'bg-[#348036] text-white cursor-pointer'
                          : isCurrent
                          ? 'bg-[#f6ba3d] text-[#3d210b] cursor-pointer'
                          : isUnlocked
                          ? 'bg-[#f6ba3d] text-[#3d210b] cursor-pointer'
                          : 'bg-[#e6cf8b] text-[#7a5a32] opacity-75 cursor-not-allowed'
                      }`}
                    >
                      <span className="text-3xl font-extrabold">{stage.id}</span>
                      <span className="text-sm font-bold">{stage.mapLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Controls Bar (Score Bar + อ่านกติกา + รับใบประกาศ if completed) */}
            <div className="w-full max-w-[820px] mt-6 md:mt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex flex-col items-center sm:items-start w-full sm:w-[300px]">
                <div className="w-full h-5 bg-[#4a280e] rounded-full overflow-hidden p-1">
                  <div
                    className="h-full bg-[#f4ba3f] rounded-full transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-base font-bold text-[#3d210b] mt-1.5 tabular-nums">
                  คะแนน {score}/60
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {allCompleted && (
                  <button
                    type="button"
                    onClick={onOpenCertificate}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#348036] hover:bg-[#2a6b2c] text-white font-bold text-lg shadow-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Award className="w-5 h-5" />
                    <span>รับใบประกาศ</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onOpenRules}
                  className="px-10 py-3.5 rounded-full bg-[#df8a29] hover:bg-[#ce7b1e] text-white font-bold text-lg sm:text-xl shadow-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  อ่านกติกา
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
