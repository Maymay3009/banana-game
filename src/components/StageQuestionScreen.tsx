import React from 'react';
import type { StageData } from '../data/gameData';
import { CroppedArtwork } from './CroppedArtwork';

interface StageQuestionScreenProps {
  stage: StageData;
  onSelectAnswer: (optionIndex: number) => void;
}

export const StageQuestionScreen: React.FC<StageQuestionScreenProps> = ({
  stage,
  onSelectAnswer,
}) => {
  return (
    <div className="flex-1 w-full canva-sky-bg flex items-center justify-center py-5 px-4 sm:px-8">
      <div className="max-w-[1280px] w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left: Character & Scene Card */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <div className="w-full max-w-[460px] aspect-[460/586] rounded-[24px] border-[6px] border-[#dfad35] overflow-hidden shadow-xl bg-[#fff6d6]">
            <CroppedArtwork crop={stage.questionImage} className="w-full h-full" />
          </div>
        </div>

        {/* Right: Cocoa Brown Question Card */}
        <div className="lg:col-span-7 bg-[#6b3c17] border-[5px] border-[#dfad35] rounded-[28px] p-6 sm:p-9 lg:p-10 text-white shadow-xl flex flex-col justify-between">
          <div className="space-y-5">
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#f6ba3d]">
              {stage.title}
            </h1>

            <p className="text-lg sm:text-[22px] font-medium text-white leading-relaxed">
              {stage.question}
            </p>
          </div>

          <div className="mt-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {stage.options.map((option, idx) => {
                // Alternating gold shades matching Canva slides (left col warmer gold, right col lighter gold)
                const isLeftCol = idx % 2 === 0;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onSelectAnswer(idx)}
                    className={`min-h-[68px] sm:min-h-[76px] px-5 py-3 rounded-full font-extrabold text-lg sm:text-xl text-[#3d210b] shadow-md transition-all duration-150 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center text-center ${
                      isLeftCol
                        ? 'bg-[#f4bc3f] hover:bg-[#e8ae2d]'
                        : 'bg-[#fae088] hover:bg-[#f2d46e]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <p className="text-xs sm:text-sm text-[#f7e7c4]">
              เลือกคำตอบเพื่อไปยังฉากถัดไป
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
