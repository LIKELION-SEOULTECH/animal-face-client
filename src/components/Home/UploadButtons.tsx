import Button from '../Button';

interface UploadButtonsProps {
  onFileSelect: (file: File) => void;
}

const VALID_TYPES = ['image/jpeg', 'image/png', 'image/heic'];
const MAX_SIZE_MB = 10;

function validateFile(file: File): string | null {
  const isValidType =
    VALID_TYPES.includes(file.type) || file.name.toLowerCase().endsWith('.heic');
  if (!isValidType) return 'JPG, PNG, HEIC 파일만 업로드 가능합니다.';
  if (file.size > MAX_SIZE_MB * 1024 * 1024)
    return `파일 크기는 최대 ${MAX_SIZE_MB}MB까지 가능합니다.`;
  return null;
}

export default function UploadButtons({ onFileSelect }: UploadButtonsProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const error = validateFile(file);
    if (error) {
      alert(error);
      return;
    }
    onFileSelect(file);
  };

  return (
    <div className="bg-white shadow-[0px_0px_20px_0px_rgba(0,0,0,0.25)] rounded-[40px] flex gap-4 px-10 py-7 w-full max-w-[725px]">
      <Button asLabel variant="primary" accept="image/*" capture="user" onChange={handleChange}>
        카메라로 촬영하기
      </Button>
      <Button asLabel variant="secondary" accept="image/jpeg,image/png,image/heic" onChange={handleChange}>
        갤러리에서 가져오기
      </Button>
    </div>
  );
}

