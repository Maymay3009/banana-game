import React from 'react';
import { CheckCircle2, AlertCircle, Play } from 'lucide-react';
import type { StageData } from '../data/gameData';
import {
  parseVideoPlayback,
  type CustomVideoSource,
} from '../utils/videoStorage';
import { CroppedArtwork } from './CroppedArtwork';
import { CutscenePlayer } from './CutscenePlayer';

interface CutsceneScreenProps {
  stage: StageData;
  selectedOptionIndex: number;
  customVideo?: CustomVideoSource;
  customVideoUrl?: string;
  onNext: () => void;
}

export const CutsceneScreen: React.FC<CutsceneScreenProps> = ({
  stage,
  selectedOptionIndex,
  customVideo,
  customVideoUrl,
  onNext,
}) => {
  const isCorrect = selectedOptionIndex === stage.correctIndex;
  const correctNum = stage.correctIndex + 1;
  const selectedNum = selectedOptionIndex + 1;
  const playback = customVideo
    ? parseVideoPlayback(customVideo, customVideoUrl)
    : null;

  const totalUnits = stage.ratioVisual.leftValue + stage.ratioVisual.rightValue;
  const leftPct = Math.round((stage.ratioVisual.leftValue / totalUnits) * 100);
  const rightPct = 100 - leftPct;

  return (
    <div className="flex-1 w-full canva-sky-bg flex items-center justify-center py-5 px-4 sm:px-8">
      <div className="max-w-[1280px] w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left: Wide Embedded Cutscene Video / Original Scene Illustration */}
        <div className="lg:col-span-7 flex flex-col justify-center gap-3">
          <div className="w-full aspect-[686/510] rounded-[24px] border-[6px] border-[#dfad35] overflow-hidden shadow-xl bg-[#241306] relative">
            {playback ? (
              <CutscenePlayer playback={playback} autoPlay />
            ) : (
              <div className="w-full h-full overflow-hidden">
                <CroppedArtwork
                  crop={stage.cutsceneImage}
                  className="w-full h-full animate-cutscene-motion"
                />
              </div>
            )}
          </div>

          {/* Clean story caption */}
          <div className="bg-[#fff9e6]/95 border-2 border-[#dfad35] rounded-2xl px-4 py-3">
            <div className="text-xs font-bold text-[#9a5c16]">
              {stage.cutsceneHeading}
            </div>
            <p className="text-sm font-medium text-[#4d290d] leading-snug mt-0.5">
              {stage.cutsceneSummary}
            </p>
          </div>
        </div>

        {/* Right: Cocoa Brown Explanation Card */}
        <div className="lg:col-span-5 bg-[#6b3c17] border-[5px] border-[#dfad35] rounded-[28px] p-6 sm:p-8 text-white shadow-xl flex flex-col justify-between">
          <div className="space-y-5">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#f6ba3d]">
              {stage.id === 6 ? 'ฉากจบ' : 'เฉลย'}
            </h1>

            {isCorrect ? (
              <div className="bg-[#348036] text-white rounded-full px-5 py-3 flex items-center justify-center gap-2.5 font-bold text-base sm:text-lg shadow-sm text-center">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>
                  คำตอบที่ถูกต้อง: ข้อ {correctNum} · +10 คะแนน
                </span>
              </div>
            ) : (
              <div className="bg-[#b43627] border border-[#f59e92]/40 text-white rounded-2xl px-4 py-3 flex items-start gap-2.5 text-sm sm:text-base shadow-sm">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#ffd1cb]" />
                <div>
                  <div className="font-bold">
                    คำตอบที่เลือก (ข้อ {selectedNum}) ยังไม่ถูกต้อง · +0 คะแนน
                  </div>
                  <div className="text-[#ffe4a0] font-bold mt-0.5">
                    คำตอบที่ถูกต้องคือ ข้อ {correctNum} ({stage.options[stage.correctIndex]})
                  </div>
                </div>
              </div>
            )}

            <div className="bg-[#562e10] rounded-2xl p-4 sm:p-5 space-y-2 border border-[#8e5726]">
              <div className="text-base font-extrabold text-[#f6ba3d]">เฉลยวิธีคิด</div>
              <div className="space-y-1.5 text-sm sm:text-base text-white leading-relaxed">
                {stage.explanationLines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </div>

            <div className="bg-[#4b270c] rounded-2xl p-3.5 space-y-2 border border-[#7d4b20]">
              <div className="flex items-center justify-between text-xs text-[#fde58e] font-semibold">
                <span>ภาพจำลองอัตราส่วน</span>
                <span className="tabular-nums">{stage.ratioVisual.summaryText}</span>
              </div>
              <div className="w-full h-5 rounded-full overflow-hidden flex bg-[#2e1706]">
                <div
                  style={{
                    width: `${leftPct}%`,
                    backgroundColor: stage.ratioVisual.leftColor,
                  }}
                  className="h-full transition-all duration-300"
                />
                <div
                  style={{
                    width: `${rightPct}%`,
                    backgroundColor: stage.ratioVisual.rightColor,
                  }}
                  className="h-full transition-all duration-300"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#f7e7c4]">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-sm inline-block"
                    style={{ backgroundColor: stage.ratioVisual.leftColor }}
                  />
                  {stage.ratioVisual.leftLabel}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-sm inline-block"
                    style={{ backgroundColor: stage.ratioVisual.rightColor }}
                  />
                  {stage.ratioVisual.rightLabel}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onNext}
            className="mt-6 w-full py-4 rounded-full bg-[#f6ba3d] hover:bg-[#e5aa2b] active:scale-[0.99] text-[#3d210b] font-extrabold text-xl flex items-center justify-center gap-2.5 shadow-md transition-all cursor-pointer"
          >
            <span>{stage.id === 6 ? 'รับใบประกาศ' : 'ไปด่านถัดไป'}</span>
            <Play className="w-5 h-5 fill-[#3d210b]" />
          </button>
        </div>
      </div>
    </div>
  );
};
