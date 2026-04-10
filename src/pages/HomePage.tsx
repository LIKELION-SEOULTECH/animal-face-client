import { useState } from 'react';
import { useNavigate } from 'react-router';
import AnimalSlider from '../components/Home/AnimalSlider';
import GenderToggle from '../components/Home/GenderToggle';
import LoadingModal from '../components/LoadingModal';
import UploadButtons from '../components/Home/UploadButtons';
import { mockResults } from '../data/mockResults';
import type { Gender } from '../types';

export default function HomePage() {
  const navigate = useNavigate();
  const [gender, setGender] = useState<Gender>('male');
  const [isLoading, setIsLoading] = useState(false);

  const handleUpload = (file: File) => {
    const url = URL.createObjectURL(file);
    setIsLoading(true);

    // AI 분석 시뮬레이션 (실제는 BE API 호출)
    setTimeout(() => {
      setIsLoading(false);
      navigate('/result', {
        state: { result: mockResults[gender], previewUrl: url },
      });
    }, 3000);
  };

  return (
    <div className="flex flex-col items-center w-full flex-1">
        {/* 헤드라인 */}
      <div className="text-center mt-[60px] px-4">
        <div className="text-5xl font-laundry font-extrabold text-primary mb-3 leading-tight">
          내 얼굴은 어떤 동물상일까?
        </div>
        <p className="text-lg font-bold text-[#5d5d5d]">
          인공지능씨가 빠르고 정확하게 알려드립니다!
        </p>
      </div>
      <AnimalSlider />

      <GenderToggle gender={gender} onGenderChange={setGender} />

      <UploadButtons onFileSelect={handleUpload} />

      <LoadingModal isOpen={isLoading} />
    </div>
  );
}

