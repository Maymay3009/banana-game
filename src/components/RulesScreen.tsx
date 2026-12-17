import React from 'react';
import { GAME_RULES, STATIC_ARTWORKS } from '../data/gameData';
import { CroppedArtwork } from './CroppedArtwork';

interface RulesScreenProps {
  onStartAdventure: () => void;
  onBackToMap: () => void;
}

export const RulesScreen: React.FC<RulesScreenProps> = ({
  onStartAdventure,
  onBackToMap,
}) => {
  return (
    <div className="flex-1 w-full canva-sky-bg flex items-center justify-center py-6 px-4 sm:px-8">
      <div className="max-w-[1260px] w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Cocoa Brown Rules Card */}
        <div className="lg:col-span-7 bg-[#6b3c17] border-[5px] border-[#dfad35] rounded-[28px] p-7 sm:p-10 text-white shadow-xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#f6ba3d] mb-7">
            กติกาการเล่น
          </h1>

          <ol className="space-y-5">
            {GAME_RULES.map((rule, index) => (
              <li key={index} className="flex items-center gap-4 sm:gap-5">
                <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#f6ba3d] text-[#3d210b] font-extrabold text-xl sm:text-2xl flex items-center justify-center shrink-0">
                  {index + 1}
                </span>
                <span className="text-lg sm:text-2xl font-bold text-white leading-snug">
                  {rule}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartAdventure}
              className="px-10 py-3.5 rounded-full bg-[#f6ba3d] hover:bg-[#e5aa2b] text-[#3d210b] font-extrabold text-xl shadow-md transition-colors whitespace-nowrap cursor-pointer"
            >
              เริ่มผจญภัย
            </button>

            <button
              type="button"
              onClick={onBackToMap}
              className="px-6 py-3.5 rounded-full bg-[#4a280e] hover:bg-[#593112] text-[#fde58e] font-semibold text-base transition-colors whitespace-nowrap cursor-pointer"
            >
              กลับไปแผนที่
            </button>
          </div>
        </div>

        {/* Right: Exact Character Artwork from Slide 3 */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[430px] aspect-[406/486] rounded-[24px] border-[6px] border-[#dfad35] overflow-hidden shadow-xl bg-[#fff6d6]">
            <CroppedArtwork crop={STATIC_ARTWORKS.rules} className="w-full h-full" />
          </div>
        </div>
      </div>
    </div>
  );
};
