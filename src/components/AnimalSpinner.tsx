import { useEffect, useState } from 'react';

// 스피너 중앙에 순환 표시될 동물 이모지 SVG
const animalIcons = [
  { src: '/spinner/fox.svg', alt: '여우' },
  { src: '/spinner/bear.svg', alt: '곰' },
  { src: '/spinner/dog.svg', alt: '강아지' },
  { src: '/spinner/deer.svg', alt: '사슴' },
];

const SIZE = 216;
const STROKE = 16;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
// 약 3/4 호 (270도)
const ARC_LENGTH = CIRCUMFERENCE * 0.75;

export default function AnimalSpinner() {
  const [rotation, setRotation] = useState(0);
  const [iconIndex, setIconIndex] = useState(0);

  // 회전 애니메이션 (requestAnimationFrame)
  useEffect(() => {
    let raf: number;
    let last: number | null = null;
    const SPEED = 180; // deg/s

    const tick = (now: number) => {
      if (last !== null) {
        const delta = (now - last) / 1000;
        setRotation((prev) => (prev + SPEED * delta) % 360);
      }
      last = now;
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // 동물 아이콘 순환 (1.5초마다)
  useEffect(() => {
    const interval = setInterval(() => {
      setIconIndex((prev) => (prev + 1) % animalIcons.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex items-center justify-center" style={{ width: SIZE, height: SIZE }}>
      {/* SVG 트랙 + 회전하는 호 */}
      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        style={{ transform: `rotate(${rotation}deg)`, position: 'absolute' }}
      >
        {/* 회색 트랙 */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="#e0e0e0"
          strokeWidth={STROKE}
        />
        {/* 오렌지 호 */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="#ff7700"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={`${ARC_LENGTH} ${CIRCUMFERENCE}`}
          strokeDashoffset={0}
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
        />
      </svg>

      {/* 중앙 동물 이모지 */}
      <img
        key={iconIndex}
        src={animalIcons[iconIndex].src}
        alt={animalIcons[iconIndex].alt}
        className="relative z-10 size-[76px] animate-[fadeIn_0.3s_ease]"
      />
    </div>
  );
}
