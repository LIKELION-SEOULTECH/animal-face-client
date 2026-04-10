
import { Link } from 'react-router'

const arrowSvg = "/public/arrow-down.svg";

export default function Header() {
  return (
    <header className="w-full bg-white shadow-[0px_4px_10px_0px_rgba(0,0,0,0.1)] flex items-center justify-between px-[70px] py-[42px] shrink-0">
    {/* 로고 */}
      <Link to="/" className="text-primary font-laundry font-bold text-2xl">
        동물상 테스트!
      </Link>
    {/* 언어 선택 드롭다운 (추후 기능 추가 예정) */}
      <div className="bg-[#f0f0f0] flex items-center justify-between pl-[25px] pr-[22px] py-[12px] rounded-[50px] w-[249px] h-[36px] cursor-pointer hover:bg-[#e5e5e5] transition-colors">
        <span className="font-bold text-primary text-xs">Language</span>
        <img src={arrowSvg} alt="" className="w-[10px] h-[9px]" />
      </div>
    </header>
  );
}
