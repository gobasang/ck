import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FFFDF7] border-t border-[#4A3F35]/10 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#7D6D61]">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg text-[#4A3F35]">치이카와 아카이브</p>
          <p className="mt-1 text-xs">
            비상업적 팬 마이크로사이트 · 오리지널 파스텔 일러스트 및 Google Fonts (Jua, Gaegu, Noto Sans KR) 사용
          </p>
        </div>

        <nav aria-label="하단 바로가기" className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium">
          <a href="#characters" className="hover:text-[#4A3F35] transition-colors whitespace-nowrap">
            캐릭터 도감
          </a>
          <a href="#worldview" className="hover:text-[#4A3F35] transition-colors whitespace-nowrap">
            세계관 가이드
          </a>
          <a href="#gallery" className="hover:text-[#4A3F35] transition-colors whitespace-nowrap">
            명장면 & 굿즈
          </a>
          <a href="#guestbook" className="hover:text-[#4A3F35] transition-colors whitespace-nowrap">
            팬 방명록
          </a>
        </nav>
      </div>
    </footer>
  );
};
