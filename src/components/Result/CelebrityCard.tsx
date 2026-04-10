interface CelebrityCardProps {
  celebrities: string[];
}

export default function CelebrityCard({ celebrities }: CelebrityCardProps) {
  return (
    <div className="bg-[#f8f8f8] rounded-[32px] w-full max-w-[725px] px-12 py-8 mb-8 flex items-center gap-16">
      <p className="text-primary font-extrabold text-4xl shrink-0">대표 연예인</p>
      <div className="flex gap-3 font-bold text-[#5e5e5e] text-base">
        {celebrities.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>
    </div>
  );
}
