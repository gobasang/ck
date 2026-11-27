import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 bg-[#FFFDF7]/88 backdrop-blur-sm border-t border-[#4A3F35]/10 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#7D6D61]">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg text-[#4A3F35]">먼작귀 아카이브</p>
          <p className="mt-1 text-xs">
            © 나가노(nagano) / 치이카와(먼작귀) 제작위원회 · 비상업적 팬 아카이브 · Google Fonts (Jua, Gaegu, Noto Sans KR) 사용
          </p>
        </div>

        <nav aria-label="하단 바로가기" className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium">
          <a href="#characters" className="hover:text-[#4A3F35] transition-colors whitespace-nowrap">
            먼작귀 도감
          </a>
          <a href="#worldview" className="hover:text-[#4A3F35] transition-colors whitespace-nowrap">
            세계관 가이드
          </a>
        </nav>
      </div>
    </footer>
  );
};
