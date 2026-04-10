import AnimalResultCard from './AnimalResultCard';
import CelebrityCard from './CelebrityCard';
import type { AnalysisResult } from '../../types';

interface ResultCardProps {
  result: AnalysisResult;
  previewUrl: string | null;
}

export default function ResultCard({ result, previewUrl }: ResultCardProps) {
  return (
    <>
      <AnimalResultCard result={result} previewUrl={previewUrl} />
      <CelebrityCard celebrities={result.celebrities} />
    </>
  );
}
