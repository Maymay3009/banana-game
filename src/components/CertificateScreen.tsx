import React, { useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import { STATIC_ARTWORKS } from '../data/gameData';
import { CroppedArtwork } from './CroppedArtwork';

interface CertificateScreenProps {
  playerName: string;
  score: number;
  onPlayAgain: () => void;
}

export const CertificateScreen: React.FC<CertificateScreenProps> = ({
  playerName,
  score,
  onPlayAgain,
}) => {
  const [downloading, setDownloading] = useState(false);
  const displayName = playerName.trim() || 'ผู้พิชิตภารกิจ';
  const pct = Math.min(100, Math.round((score / 60) * 100));

  const handleDownloadCertificate = async () => {
    setDownloading(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1400;
      canvas.height = 920;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Sky-to-cream gradient matching Canva background
      const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      bgGrad.addColorStop(0, '#b8e7f4');
      bgGrad.addColorStop(0.55, '#dcf2ec');
      bgGrad.addColorStop(1, '#fbf1c4');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Certificate card
      const cardX = 70;
      const cardY = 60;
      const cardW = 1260;
      const cardH = 800;
      const radius = 36;

      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, radius);
      ctx.fillStyle = '#fdf8e4';
      ctx.fill();
      ctx.lineWidth = 14;
      ctx.strokeStyle = '#dfad35';
      ctx.stroke();

      // Inner hairline border
      ctx.beginPath();
      ctx.roundRect(cardX + 24, cardY + 24, cardW - 48, cardH - 48, radius - 12);
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#e8c96b';
      ctx.stroke();

      ctx.textAlign = 'center';

      // Title
      ctx.fillStyle = '#df8a29';
      ctx.font = 'bold 58px Prompt, sans-serif';
      ctx.fillText('ใบประกาศนียบัตร', canvas.width / 2, 168);

      ctx.fillStyle = '#4d290d';
      ctx.font = '600 28px Prompt, sans-serif';
      ctx.fillText('ขอมอบให้แก่', canvas.width / 2, 232);

      // Student Name
      ctx.fillStyle = '#b45309';
      ctx.font = 'bold 52px Prompt, sans-serif';
      ctx.fillText(displayName, canvas.width / 2, 322);

      // Underline under name
      ctx.strokeStyle = '#dfad35';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(420, 346);
      ctx.lineTo(980, 346);
      ctx.stroke();

      // Achievement details
      ctx.fillStyle = '#3d210b';
      ctx.font = 'bold 30px Prompt, sans-serif';
      ctx.fillText('ผู้พิชิตภารกิจ Banana Honey Adventure', canvas.width / 2, 418);
      ctx.fillText(
        'ภารกิจพิชิตอัตราส่วนการผลิตกล้วยเล็บมือนางอบน้ำผึ้ง',
        canvas.width / 2,
        466
      );
      ctx.fillText(
        'ด้วยความมุ่งมั่นและความรู้เกี่ยวกับอัตราส่วน',
        canvas.width / 2,
        514
      );

      // School line
      ctx.fillStyle = '#2b1606';
      ctx.font = 'bold 34px Prompt, sans-serif';
      ctx.fillText(
        'โรงเรียนเทศบาล ๑ (บ้านท่าตะเภา) จังหวัดชุมพร',
        canvas.width / 2,
        602
      );

      // Score
      ctx.fillStyle = '#348036';
      ctx.font = 'bold 26px Prompt, sans-serif';
      ctx.fillText(`ผ่านครบ 6 ด่าน · คะแนนรวม ${score}/60 คะแนน`, canvas.width / 2, 666);

      // Closing note
      ctx.fillStyle = '#c47119';
      ctx.font = '600 22px Prompt, sans-serif';
      ctx.fillText(
        'ทุกคนเก่งมากเลย! การใช้ความรู้เรื่องอัตราส่วนช่วยให้เราสร้างผลิตภัณฑ์ OTOP ชุมพรได้อย่างมีคุณภาพ',
        canvas.width / 2,
        742
      );
      ctx.fillText('แล้วพบกันใหม่ในเกมต่อไป', canvas.width / 2, 778);

      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `certificate-banana-honey-${displayName}.png`;
      a.click();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="flex-1 w-full canva-sky-bg flex items-center justify-center py-6 px-4 sm:px-8">
      <div className="max-w-[1280px] w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Certificate Card matching Slide 16 */}
        <div className="lg:col-span-8 bg-[#fdf8e4] border-[8px] border-[#dfad35] rounded-[28px] p-7 sm:p-11 text-center shadow-xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#df8a29] mb-4">
            ใบประกาศนียบัตร
          </h1>

          <p className="text-base sm:text-lg text-[#4d290d] font-medium">
            ขอมอบให้แก่
          </p>

          <div className="my-5 py-3 border-b-2 border-[#ebd07c] max-w-md mx-auto">
            <p className="text-2xl sm:text-4xl font-extrabold text-[#8f470b] break-words">
              {displayName}
            </p>
          </div>

          <div className="space-y-1.5 text-base sm:text-xl font-bold text-[#4d290d] leading-relaxed mt-5">
            <p>ผู้พิชิตภารกิจ Banana Honey Adventure</p>
            <p>ภารกิจพิชิตอัตราส่วนการผลิตกล้วยเล็บมือนางอบน้ำผึ้ง</p>
            <p>ด้วยความมุ่งมั่นและความรู้เกี่ยวกับอัตราส่วน</p>
          </div>

          <p className="mt-7 text-xl sm:text-2xl font-extrabold text-[#2b1606]">
            โรงเรียนเทศบาล ๑ (บ้านท่าตะเภา) จังหวัดชุมพร
          </p>

          <p className="mt-6 text-sm sm:text-base font-semibold text-[#c47119] leading-relaxed max-w-2xl mx-auto">
            ทุกคนเก่งมากเลย! การใช้ความรู้เรื่องอัตราส่วนช่วยให้เราสร้างผลิตภัณฑ์ OTOP ชุมพรได้อย่างมีคุณภาพ
            แล้วพบกันใหม่ในเกมต่อไป
          </p>
        </div>

        {/* Right: Score, Character Artwork, Download & Play Again */}
        <div className="lg:col-span-4 flex flex-col items-center gap-5">
          <div className="w-full max-w-[340px] flex flex-col items-center">
            <div className="w-full h-6 bg-[#4a280e] rounded-full overflow-hidden p-1 border-2 border-[#3d210b]">
              <div
                className="h-full bg-[#f4ba3f] rounded-full transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="mt-2 text-base sm:text-lg font-extrabold text-[#3d210b] tabular-nums">
              ผ่านครบ 6 ด่าน · คะแนน {score}/60
            </span>
          </div>

          <div className="w-full max-w-[340px] aspect-[330/293] rounded-[24px] border-[6px] border-[#dfad35] overflow-hidden shadow-xl bg-[#fff6d6]">
            <CroppedArtwork crop={STATIC_ARTWORKS.certificate} className="w-full h-full" />
          </div>

          <div className="w-full max-w-[340px] space-y-3">
            <button
              type="button"
              disabled={downloading}
              onClick={handleDownloadCertificate}
              className="w-full py-3.5 px-6 rounded-full bg-[#348036] hover:bg-[#2a6b2c] text-white font-bold text-lg flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
            >
              <Download className="w-5 h-5 shrink-0" />
              <span>{downloading ? 'กำลังสร้างไฟล์...' : 'ดาวน์โหลดใบประกาศ'}</span>
            </button>

            <button
              type="button"
              onClick={onPlayAgain}
              className="w-full py-4 px-6 rounded-full bg-[#df8a29] hover:bg-[#ce7b1e] text-white font-extrabold text-xl flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-5 h-5 shrink-0" />
              <span>เล่นอีกครั้ง</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
