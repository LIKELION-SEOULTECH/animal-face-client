import { useEffect, useRef } from 'react';

const animalImages = [
  { src: '/slider/dog.png', alt: '강아지' },
  { src: '/slider/deer.png', alt: '사슴' },
  { src: '/slider/fox.png', alt: '여우' },
  { src: '/slider/bear.png', alt: '곰' },
];

// 무한 루프를 위해 이미지를 6벌 복제
const infiniteImages = [...animalImages, ...animalImages, ...animalImages, ...animalImages];

const ITEM_WIDTH = 240;  // px
const GAP = 16;           // px (gap-4)
const STEP = ITEM_WIDTH + GAP; // 한 칸 이동 거리
const LOOP_WIDTH = animalImages.length * STEP; // 원본 한 세트 너비

export default function AnimalSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(LOOP_WIDTH); // 중간 세트에서 시작
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const SPEED = 0.6; // px per frame

    const animate = () => {
      offsetRef.current += SPEED;

      // 원본 한 세트만큼 이동했으면 처음 위치로 순간이동 (무한루프)
      if (offsetRef.current >= LOOP_WIDTH * 2) {
        offsetRef.current -= LOOP_WIDTH;
      }

      if (trackRef.current) {
        trackRef.current.style.transform = `translateX(-${offsetRef.current}px)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className="w-full overflow-hidden mt-[63px] mb-12">
      <div
        ref={trackRef}
        className="flex gap-4 will-change-transform"
        style={{ width: `${infiniteImages.length * STEP}px` }}
      >
        {infiniteImages.map((img, i) => (
          <div
            key={i}
            className="rounded-[24px] overflow-hidden shrink-0 max-w-[306px] max-h-[306px]"
          >
            <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
