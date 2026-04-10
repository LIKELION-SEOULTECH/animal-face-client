type Gender = 'male' | 'female';

interface GenderToggleProps {
  gender: Gender;
  onGenderChange: (gender: Gender) => void;
}

export default function GenderToggle({ gender, onGenderChange }: GenderToggleProps) {
  return (
    <div className="bg-white shadow-[0px_0px_20px_0px_rgba(0,0,0,0.25)] rounded-full px-5 py-3 flex items-center gap-4 mb-6">
      <div className="flex gap-1">
        <button
          onClick={() => onGenderChange('male')}
          className={`flex items-center gap-1 px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${
            gender === 'male' ? 'bg-[#ff7700] text-white' : 'text-[#191919]'
          }`}
        >
          <span>👱</span>
          <span>남자</span>
        </button>
        <button
          onClick={() => onGenderChange('female')}
          className={`flex items-center gap-1 px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${
            gender === 'female' ? 'bg-[#ff7700] text-white' : 'text-[#191919]'
          }`}
        >
          <span>👩</span>
          <span>여자</span>
        </button>
      </div>
      <div className="flex items-center gap-2 text-[#a1a1a1] text-sm font-medium">
        <span>웹캠으로 촬영</span>
        <span className="size-1 rounded-full bg-[#a1a1a1] inline-block" />
        <span>JPG, PNG, HEIC 지원</span>
        <span className="size-1 rounded-full bg-[#a1a1a1] inline-block" />
        <span>사진은 저장되지 않습니다.</span>
      </div>
    </div>
  );
}
