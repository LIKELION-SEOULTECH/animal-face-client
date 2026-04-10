import AnimalSpinner from './AnimalSpinner';

interface LoadingModalProps {
  isOpen: boolean;
}

export default function LoadingModal({ isOpen }: LoadingModalProps) {
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-10" />
      <div className="fixed inset-0 z-20 flex items-center justify-center">
        <div className="bg-white rounded-[80px] shadow-[0px_0px_40px_0px_rgba(0,0,0,0.25)] w-[600px] h-[600px] flex flex-col items-center justify-center gap-[68px]">
          <AnimalSpinner />
          <div className="flex flex-col items-center gap-3">
            <p className="font-extrabold font-laundry text-primary text-2xl">당신의 동물상을 진단중...</p>
            <p className="font-bold text-[#5d5d5d] text-lg">얼굴을 확인하는 중....</p>
          </div>
        </div>
      </div>
    </>
  );
}
