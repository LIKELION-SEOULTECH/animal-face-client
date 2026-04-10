import { useLocation, useNavigate } from 'react-router';
import Button from '../components/Button';
import ResultCard from '../components/Result/ResultCard';
import type { AnalysisResult } from '../types';

interface LocationState {
  result: AnalysisResult;
  previewUrl: string | null;
}

export default function ResultPage() {
  const navigate = useNavigate();
  const { state } = useLocation() as { state: LocationState | null };

  // result 없이 직접 접근하면 홈으로 리다이렉트
  if (!state?.result) {
    navigate('/', { replace: true });
    return null;
  }

  const { result, previewUrl } = state;

  const handleRetry = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    navigate('/');
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: '동물상 테스트 결과',
        text: `나는 ${result.matchRate}% ${result.animalType}! 너도 해봐!`,
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      alert('링크가 복사되었습니다!');
    }
  };

  return (
    <div className="flex flex-col items-center w-full flex-1 py-10 px-4">
      <ResultCard result={result} previewUrl={previewUrl} />

      {/* 버튼 */}
      <div className="bg-white shadow-[0px_0px_20px_0px_rgba(0,0,0,0.25)] rounded-[40px] flex gap-4 px-10 py-7 w-full max-w-[725px]">
        <Button variant="primary" onClick={handleRetry}>
          다시 검사해보기
        </Button>
        <Button variant="secondary" onClick={handleShare}>
          친구들에게도 알려주기
        </Button>
      </div>
    </div>
  );
}
