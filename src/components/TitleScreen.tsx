import React from 'react';
import { Play } from 'lucide-react';
import { STATIC_ARTWORKS } from '../data/gameData';
import { CroppedArtwork } from './CroppedArtwork';

interface TitleScreenProps {
  playerName: string;
  onChangeName: (name: string) => void;
  onStartGame: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  playerName,
  onChangeName,
  onStartGame,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartGame();
  };

  return (
    <div className="min-h-screen w-full bg-[#f8dc77] flex flex-col lg:flex-row items-stretch">
      {/* Left Half: Canva Cocoa Card */}
      <div className="w-full lg:w-[49%] flex items-center justify-center p-5 sm:p-8 lg:p-10">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-[560px] bg-[#6b3c17] border-[5px] border-[#dfad35] rounded-[28px] p-7 sm:p-10 text-white shadow-xl flex flex-col justify-between"
        >
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-wide text-[#f6ba3d] leading-[1.12] uppercase">
              BANANA HONEY
              <br />
              ADVENTURE
            </h1>

            <p className="text-lg sm:text-2xl font-bold text-white leading-snug">
              ภารกิจพิชิตอัตราส่วนการผลิตกล้วยเล็บมือนางอบน้ำผึ้ง
            </p>

            <p className="text-sm sm:text-base text-[#f7e7c4] leading-relaxed">
              เกมการศึกษาสำหรับนักเรียนระดับประถม/มัธยมต้น ผจญภัย 6 ด่าน เพื่อผลิตสินค้า OTOP ชุมพร
            </p>
          </div>

          <div className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="player-name-input"
                className="block text-sm sm:text-base font-bold text-white mb-2"
              >
                ชื่อผู้เข้าร่วมกิจกรรม
              </label>
              <input
                id="player-name-input"
                type="text"
                value={playerName}
                onChange={(e) => onChangeName(e.target.value)}
                placeholder="พิมพ์ชื่อของคุณที่นี่"
                maxLength={60}
                className="w-full h-14 px-5 rounded-full bg-white text-[#3d210b] placeholder:text-[#9c866e] text-base sm:text-lg font-medium outline-none focus-visible:ring-4 focus-visible:ring-[#f6ba3d]"
              />
            </div>

            <button
              type="submit"
              className="w-full h-16 rounded-full bg-[#f6ba3d] hover:bg-[#e9ab2c] active:scale-[0.99] text-[#3d210b] font-extrabold text-xl sm:text-2xl flex items-center justify-center gap-3 shadow-md transition-all cursor-pointer"
            >
              <Play className="w-6 h-6 fill-[#3d210b]" />
              <span>เริ่มเกม</span>
            </button>
          </div>
        </form>
      </div>

      {/* Right Half: Exact Character Illustration from Slide 1 */}
      <div className="w-full lg:w-[51%] min-h-[380px] lg:min-h-screen relative">
        <CroppedArtwork
          crop={STATIC_ARTWORKS.title}
          className="w-full h-full min-h-[380px] lg:min-h-screen"
          objectPosition="center top"
        />
      </div>
    </div>
  );
};
