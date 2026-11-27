import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { href: '#characters', label: '캐릭터 도감' },
  { href: '#worldview', label: '세계관 가이드' },
  { href: '#gallery', label: '명장면 & 굿즈' },
  { href: '#guestbook', label: '팬 방명록' },
];

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF7]/95 backdrop-blur-sm border-b border-[#4A3F35]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-xl sm:text-2xl tracking-tight text-[#4A3F35] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8FAB] rounded-lg"
        >
          치이카와 아카이브
        </a>

        {/* Zone 2: Clean single-line text nav links (Desktop) */}
        <nav aria-label="주 메뉴" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#4A3F35]/80 hover:text-[#4A3F35] hover:underline underline-offset-8 decoration-2 decoration-[#FF8FAB] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8FAB] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA (Desktop) & Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#characters"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-[#4A3F35] bg-[#FFD166] hover:bg-[#FFC43D] rounded-[24px] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A3F35]"
          >
            도감 보러가기
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[24px] text-[#4A3F35] hover:bg-[#FFEBF0] transition-colors focus-visible:outline-2 focus-visible:outline-[#FF8FAB]"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation (<= 768px) */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="모바일 메뉴"
          className="md:hidden bg-[#FFFDF7] border-t border-[#4A3F35]/10 px-4 py-4 space-y-1 shadow-md"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="block w-full px-4 py-3 text-base font-medium text-[#4A3F35] hover:bg-[#FFEBF0] rounded-[18px] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#characters"
              onClick={handleLinkClick}
              className="block w-full text-center px-5 py-3 text-sm font-bold text-[#4A3F35] bg-[#FFD166] rounded-[24px]"
            >
              도감 보러가기
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
