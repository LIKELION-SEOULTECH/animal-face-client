import type { AnalysisResult } from '../../types';

const imgFox = "/slider/fox.png";

interface AnimalResultCardProps {
  result: AnalysisResult;
  previewUrl: string | null;
}

export default function AnimalResultCard({ result, previewUrl }: AnimalResultCardProps) {
  return (
    <div className="bg-[#f8f8f8] rounded-[32px] w-full max-w-[725px] p-10 mb-7">
      <div className="flex gap-10 items-start">
        {/* 왼쪽: 이미지 + 동물명 */}
        <div className="flex flex-col items-center gap-6 shrink-0 w-[235px]">
          <div className="w-[235px] h-[235px] rounded-2xl overflow-hidden">
            <img
              src={previewUrl ?? imgFox}
              alt={result.animalType}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center">
            <p className="text-[#5e5e5e] font-bold text-base mb-2">{result.tagline}</p>
            <p className="text-primary font-extrabold font-laundry text-4xl">{result.animalType}</p>
          </div>
        </div>

        {/* 오른쪽: 일치도 + 바 차트 + 설명 */}
        <div className="flex flex-col gap-6 flex-1">
          {/* 일치도 */}
          <div>
            <p className="text-[#5e5e5e] font-bold text-base mb-1">일치도</p>
            <p className="text-[#191919] font-laundry font-extrabold text-6xl leading-none">{result.matchRate}%</p>
          </div>

          {/* 프로그레스 바 */}
          <div className="flex gap-7">
            <div className="flex flex-col gap-2.5 text-[#5e5e5e] font-bold text-sm shrink-0">
              {result.scores.map((s) => (
                <span key={s.name}>{s.name}</span>
              ))}
            </div>
            <div className="flex flex-col gap-2 flex-1">
              {result.scores.map((s) => (
                <div key={s.name} className="relative h-4 w-full rounded-full bg-[#d9d9d9] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-700"
                    style={{ width: `${s.percentage}%` }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 설명 */}
          <p className="text-[#1f1f1f] text-xs font-semibold leading-relaxed">{result.description}</p>
        </div>
      </div>
    </div>
  );
}
