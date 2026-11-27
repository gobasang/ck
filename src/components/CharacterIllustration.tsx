import React from 'react';
import { CharacterId, WorldviewTabId } from '../data/archiveData';

interface CharacterIllustrationProps {
  id: CharacterId;
  className?: string;
}

export const CharacterIllustration: React.FC<CharacterIllustrationProps> = ({ id, className = 'w-28 h-28' }) => {
  switch (id) {
    case 'chiikawa':
      return (
        <svg viewBox="0 0 140 140" className={className} role="img" aria-label="치이카와 일러스트">
          <circle cx="66" cy="76" r="42" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3.2" />
          {/* Round bear ears */}
          <circle cx="36" cy="41" r="12" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3.2" />
          <circle cx="36" cy="42" r="5.5" fill="#FFB3C6" />
          <circle cx="96" cy="41" r="12" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3.2" />
          <circle cx="96" cy="42" r="5.5" fill="#FFB3C6" />
          {/* Masking seamless forehead */}
          <path d="M34 49 Q66 32 98 49" fill="#FFFFFF" />
          {/* Cute eyes & highlights */}
          <circle cx="51" cy="70" r="4.6" fill="#4A3F35" />
          <circle cx="49.5" cy="68.5" r="1.5" fill="#FFFFFF" />
          <circle cx="81" cy="70" r="4.6" fill="#4A3F35" />
          <circle cx="79.5" cy="68.5" r="1.5" fill="#FFFFFF" />
          {/* Eyebrows */}
          <path d="M45 61 Q50 58 55 61" fill="none" stroke="#4A3F35" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M77 61 Q82 58 87 61" fill="none" stroke="#4A3F35" strokeWidth="2.3" strokeLinecap="round" />
          {/* Rosy cheeks */}
          <ellipse cx="40" cy="80" rx="7.5" ry="4.5" fill="#FF8FAB" opacity="0.55" />
          <ellipse cx="92" cy="80" rx="7.5" ry="4.5" fill="#FF8FAB" opacity="0.55" />
          {/* Tiny mouth */}
          <path d="M58 80 Q62 85 66 80 Q70 85 74 80" fill="none" stroke="#4A3F35" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Tiny pink sasumata wand cleanly beside character */}
          <line x1="122" y1="54" x2="122" y2="112" stroke="#FF8FAB" strokeWidth="4" strokeLinecap="round" />
          <path d="M114 44 Q122 58 130 44" fill="none" stroke="#FF8FAB" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'hachiware':
      return (
        <svg viewBox="0 0 140 140" className={className} role="img" aria-label="하치와레 일러스트">
          {/* Cat ears */}
          <path d="M31 56 L36 24 L59 42 Z" fill="#7CC6FE" stroke="#4A3F35" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M109 56 L104 24 L81 42 Z" fill="#7CC6FE" stroke="#4A3F35" strokeWidth="3.2" strokeLinejoin="round" />
          {/* Face */}
          <circle cx="70" cy="76" r="46" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3.2" />
          {/* Blue hachiware forehead bangs */}
          <path
            d="M27 62 C36 33, 62 29, 70 48 C78 29, 104 33, 113 62 C101 52, 83 52, 70 61 C57 52, 39 52, 27 62 Z"
            fill="#7CC6FE"
            stroke="#4A3F35"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Eyes */}
          <circle cx="53" cy="73" r="4.8" fill="#4A3F35" />
          <circle cx="51.5" cy="71.5" r="1.6" fill="#FFFFFF" />
          <circle cx="87" cy="73" r="4.8" fill="#4A3F35" />
          <circle cx="85.5" cy="71.5" r="1.6" fill="#FFFFFF" />
          {/* Cheeks */}
          <ellipse cx="42" cy="83" rx="7.5" ry="4.5" fill="#FF8FAB" opacity="0.48" />
          <ellipse cx="98" cy="83" rx="7.5" ry="4.5" fill="#FF8FAB" opacity="0.48" />
          {/* Cheerful cat smile */}
          <path d="M62 82 Q66 87 70 82 Q74 87 78 82" fill="none" stroke="#4A3F35" strokeWidth="2.6" strokeLinecap="round" />
          {/* Whiskers */}
          <line x1="25" y1="75" x2="34" y2="77" stroke="#4A3F35" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="25" y1="83" x2="34" y2="83" stroke="#4A3F35" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="106" y1="77" x2="115" y2="75" stroke="#4A3F35" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="106" y1="83" x2="115" y2="83" stroke="#4A3F35" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'usagi':
      return (
        <svg viewBox="0 0 140 140" className={className} role="img" aria-label="우사기 일러스트">
          {/* Long bunny ears */}
          <ellipse cx="52" cy="34" rx="10" ry="26" transform="rotate(-8 52 34)" fill="#FFE699" stroke="#4A3F35" strokeWidth="3.2" />
          <ellipse cx="52" cy="35" rx="4.5" ry="15" transform="rotate(-8 52 35)" fill="#FFB3C6" />
          <ellipse cx="88" cy="34" rx="10" ry="26" transform="rotate(8 88 34)" fill="#FFE699" stroke="#4A3F35" strokeWidth="3.2" />
          <ellipse cx="88" cy="35" rx="4.5" ry="15" transform="rotate(8 88 35)" fill="#FFB3C6" />
          {/* Face */}
          <circle cx="70" cy="82" r="44" fill="#FFE699" stroke="#4A3F35" strokeWidth="3.2" />
          {/* Mischievous eyes */}
          <circle cx="54" cy="76" r="4.6" fill="#4A3F35" />
          <circle cx="52.6" cy="74.6" r="1.5" fill="#FFFFFF" />
          <circle cx="86" cy="76" r="4.6" fill="#4A3F35" />
          <circle cx="84.6" cy="74.6" r="1.5" fill="#FFFFFF" />
          {/* Confident eyebrows */}
          <path d="M47 66 L59 69" stroke="#4A3F35" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M93 66 L81 69" stroke="#4A3F35" strokeWidth="2.5" strokeLinecap="round" />
          {/* Cheeks */}
          <ellipse cx="43" cy="86" rx="7.5" ry="4.5" fill="#FF8FAB" opacity="0.55" />
          <ellipse cx="97" cy="86" rx="7.5" ry="4.5" fill="#FF8FAB" opacity="0.55" />
          {/* Energetic mouth */}
          <path d="M62 86 Q70 96 78 86 Z" fill="#FF8FAB" stroke="#4A3F35" strokeWidth="2.4" strokeLinejoin="round" />
        </svg>
      );

    case 'momonga':
      return (
        <svg viewBox="0 0 140 140" className={className} role="img" aria-label="모몽가 일러스트">
          {/* Fluffy tail behind */}
          <ellipse cx="105" cy="96" rx="22" ry="18" fill="#E9E2F5" stroke="#4A3F35" strokeWidth="3" />
          {/* Round flying squirrel ears */}
          <ellipse cx="38" cy="48" rx="14" ry="11" transform="rotate(-24 38 48)" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3.2" />
          <ellipse cx="102" cy="48" rx="14" ry="11" transform="rotate(24 102 48)" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3.2" />
          {/* Face */}
          <circle cx="70" cy="78" r="44" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3.2" />
          {/* Lavender crown tuft */}
          <path d="M46 42 Q70 30 94 42 Q82 52 70 48 Q58 52 46 42 Z" fill="#C5B4E3" stroke="#4A3F35" strokeWidth="2.6" strokeLinejoin="round" />
          {/* Sparkling big eyes */}
          <circle cx="53" cy="74" r="6" fill="#4A3F35" />
          <circle cx="51" cy="72" r="2.2" fill="#FFFFFF" />
          <circle cx="87" cy="74" r="6" fill="#4A3F35" />
          <circle cx="85" cy="72" r="2.2" fill="#FFFFFF" />
          {/* Cheeks */}
          <ellipse cx="41" cy="84" rx="8" ry="4.5" fill="#FF8FAB" opacity="0.55" />
          <ellipse cx="99" cy="84" rx="8" ry="4.5" fill="#FF8FAB" opacity="0.55" />
          {/* Cheeky smile */}
          <path d="M62 84 Q66 89 70 84 Q74 89 78 84" fill="none" stroke="#4A3F35" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'kurimanju':
      return (
        <svg viewBox="0 0 140 140" className={className} role="img" aria-label="쿠리만주 일러스트">
          {/* Small round ears */}
          <circle cx="37" cy="45" r="11" fill="#D4A373" stroke="#4A3F35" strokeWidth="3.2" />
          <circle cx="103" cy="45" r="11" fill="#D4A373" stroke="#4A3F35" strokeWidth="3.2" />
          {/* Chestnut-bun face */}
          <circle cx="70" cy="78" r="45" fill="#FFF2D6" stroke="#4A3F35" strokeWidth="3.2" />
          {/* Warm chestnut brown top */}
          <path d="M27 67 C32 33, 108 33, 113 67 C94 56, 46 56, 27 67 Z" fill="#C68B59" stroke="#4A3F35" strokeWidth="2.8" />
          {/* Calm eyes */}
          <circle cx="53" cy="76" r="4.4" fill="#4A3F35" />
          <circle cx="87" cy="76" r="4.4" fill="#4A3F35" />
          {/* Relaxed cheeks */}
          <ellipse cx="42" cy="84" rx="7.5" ry="4.2" fill="#FF8FAB" opacity="0.45" />
          <ellipse cx="98" cy="84" rx="7.5" ry="4.2" fill="#FF8FAB" opacity="0.45" />
          {/* Content wavy mouth */}
          <path d="M62 86 Q70 91 78 86" fill="none" stroke="#4A3F35" strokeWidth="2.6" strokeLinecap="round" />
          {/* Mini beverage cup */}
          <rect x="104" y="88" width="18" height="22" rx="4" fill="#FFE699" stroke="#4A3F35" strokeWidth="2.4" />
          <path d="M104 94 H122" stroke="#FFFFFF" strokeWidth="3" />
        </svg>
      );

    case 'rakko':
      return (
        <svg viewBox="0 0 140 140" className={className} role="img" aria-label="랏코 일러스트">
          {/* Sea otter ears */}
          <circle cx="36" cy="44" r="11" fill="#B69B84" stroke="#4A3F35" strokeWidth="3.2" />
          <circle cx="104" cy="44" r="11" fill="#B69B84" stroke="#4A3F35" strokeWidth="3.2" />
          {/* Face */}
          <circle cx="70" cy="76" r="45" fill="#F5EBE0" stroke="#4A3F35" strokeWidth="3.2" />
          {/* Determined cross scar/mark on forehead */}
          <path d="M70 42 L70 53 M65 47.5 L75 47.5" stroke="#8FB996" strokeWidth="3.2" strokeLinecap="round" />
          {/* Focused eyes */}
          <circle cx="53" cy="73" r="4.6" fill="#4A3F35" />
          <circle cx="51.5" cy="71.5" r="1.5" fill="#FFFFFF" />
          <circle cx="87" cy="73" r="4.6" fill="#4A3F35" />
          <circle cx="85.5" cy="71.5" r="1.5" fill="#FFFFFF" />
          {/* Nose & resolute smile */}
          <ellipse cx="70" cy="80" rx="4.5" ry="3.2" fill="#4A3F35" />
          <path d="M62 87 Q70 92 78 87" fill="none" stroke="#4A3F35" strokeWidth="2.6" strokeLinecap="round" />
          {/* Tiny hero cape collar */}
          <path d="M35 107 Q70 120 105 107" fill="none" stroke="#8FB996" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    case 'shisa':
      return (
        <svg viewBox="0 0 140 140" className={className} role="img" aria-label="시사 일러스트">
          <circle cx="38" cy="46" r="14" fill="#F4A261" stroke="#4A3F35" strokeWidth="3.2" />
          <circle cx="102" cy="46" r="14" fill="#F4A261" stroke="#4A3F35" strokeWidth="3.2" />
          <circle cx="70" cy="76" r="44" fill="#FFF2D6" stroke="#4A3F35" strokeWidth="3.2" />
          <path d="M40 52 Q70 36 100 52" fill="none" stroke="#F4A261" strokeWidth="7" strokeLinecap="round" />
          <circle cx="53" cy="74" r="4.6" fill="#4A3F35" />
          <circle cx="87" cy="74" r="4.6" fill="#4A3F35" />
          <ellipse cx="42" cy="84" rx="7.5" ry="4.5" fill="#FF8FAB" opacity="0.55" />
          <ellipse cx="98" cy="84" rx="7.5" ry="4.5" fill="#FF8FAB" opacity="0.55" />
          <path d="M60 85 Q70 93 80 85" fill="none" stroke="#4A3F35" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );

    case 'kani':
      return (
        <svg viewBox="0 0 140 140" className={className} role="img" aria-label="카니 일러스트">
          <circle cx="42" cy="36" r="10" fill="#F28482" stroke="#4A3F35" strokeWidth="3" />
          <circle cx="98" cy="36" r="10" fill="#F28482" stroke="#4A3F35" strokeWidth="3" />
          <circle cx="70" cy="78" r="44" fill="#FFE8E6" stroke="#4A3F35" strokeWidth="3.2" />
          <circle cx="54" cy="74" r="4.6" fill="#4A3F35" />
          <circle cx="86" cy="74" r="4.6" fill="#4A3F35" />
          <ellipse cx="42" cy="84" rx="7.5" ry="4.5" fill="#FF8FAB" opacity="0.55" />
          <ellipse cx="98" cy="84" rx="7.5" ry="4.5" fill="#FF8FAB" opacity="0.55" />
          <path d="M62 84 Q66 89 70 84 Q74 89 78 84" fill="none" stroke="#4A3F35" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
  }
};

export const HeroStorybookIllustration: React.FC = () => {
  return (
    <svg
      viewBox="0 0 560 400"
      className="w-full h-auto"
      role="img"
      aria-label="치이카와, 하치와레, 우사기가 풀밭 위에서 함께 웃고 있는 동화책 일러스트"
    >
      <defs>
        <linearGradient id="skyWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFEBF0" />
          <stop offset="65%" stopColor="#FFFDF7" />
          <stop offset="100%" stopColor="#EBF7EE" />
        </linearGradient>
      </defs>
      <rect width="560" height="400" rx="28" fill="url(#skyWash)" />
      {/* Soft clouds */}
      <g fill="#FFFFFF" opacity="0.92">
        <circle cx="96" cy="78" r="24" />
        <circle cx="122" cy="72" r="30" />
        <circle cx="150" cy="80" r="22" />
        <circle cx="420" cy="68" r="20" />
        <circle cx="446" cy="64" r="26" />
        <circle cx="472" cy="72" r="18" />
      </g>
      {/* Rolling pastel meadow */}
      <path d="M0 290 Q150 250 300 282 T560 272 L560 400 L0 400 Z" fill="#DFF2DF" />
      <path d="M0 325 Q180 295 360 322 T560 310 L560 400 L0 400 Z" fill="#CDE8CD" />
      {/* Tiny sparkles & stars */}
      <g fill="#FFD166">
        <path d="M275 56 L279 68 L291 72 L279 76 L275 88 L271 76 L259 72 L271 68 Z" />
        <circle cx="195" cy="108" r="4" />
        <circle cx="378" cy="112" r="4" />
      </g>

      {/* Left: Hachiware */}
      <g transform="translate(88, 152)">
        <ellipse cx="64" cy="148" rx="44" ry="10" fill="#4A3F35" opacity="0.09" />
        <path d="M26 52 L32 22 L54 38 Z" fill="#7CC6FE" stroke="#4A3F35" strokeWidth="3.2" strokeLinejoin="round" />
        <path d="M102 52 L96 22 L74 38 Z" fill="#7CC6FE" stroke="#4A3F35" strokeWidth="3.2" strokeLinejoin="round" />
        {/* Stubby arms & feet */}
        <ellipse cx="26" cy="110" rx="10" ry="7" transform="rotate(-25 26 110)" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3" />
        <ellipse cx="102" cy="108" rx="10" ry="7" transform="rotate(25 102 108)" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3" />
        <ellipse cx="48" cy="141" rx="10" ry="7" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3" />
        <ellipse cx="80" cy="141" rx="10" ry="7" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3" />
        <ellipse cx="64" cy="112" rx="34" ry="29" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3.2" />
        <circle cx="64" cy="72" r="42" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3.2" />
        <path
          d="M25 60 C33 34, 57 30, 64 47 C71 30, 95 34, 103 60 C92 50, 76 50, 64 59 C52 50, 36 50, 25 60 Z"
          fill="#7CC6FE"
          stroke="#4A3F35"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <circle cx="49" cy="70" r="4.3" fill="#4A3F35" />
        <circle cx="79" cy="70" r="4.3" fill="#4A3F35" />
        <ellipse cx="38" cy="79" rx="6.5" ry="3.8" fill="#FF8FAB" opacity="0.5" />
        <ellipse cx="90" cy="79" rx="6.5" ry="3.8" fill="#FF8FAB" opacity="0.5" />
        <path d="M57 78 Q60.5 83 64 78 Q67.5 83 71 78" fill="none" stroke="#4A3F35" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Center: Chiikawa */}
      <g transform="translate(216, 158)">
        <ellipse cx="64" cy="154" rx="46" ry="11" fill="#4A3F35" opacity="0.1" />
        {/* Stubby arms & feet */}
        <ellipse cx="25" cy="112" rx="10" ry="7" transform="rotate(-30 25 112)" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3" />
        <ellipse cx="103" cy="112" rx="10" ry="7" transform="rotate(30 103 112)" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3" />
        <ellipse cx="47" cy="146" rx="10" ry="7" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3" />
        <ellipse cx="81" cy="146" rx="10" ry="7" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3" />
        <ellipse cx="64" cy="116" rx="35" ry="30" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3.2" />
        <circle cx="34" cy="36" r="12" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3.2" />
        <circle cx="94" cy="36" r="12" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3.2" />
        <circle cx="64" cy="72" r="43" fill="#FFFFFF" stroke="#4A3F35" strokeWidth="3.2" />
        <circle cx="34" cy="37" r="5.5" fill="#FFB3C6" />
        <circle cx="94" cy="37" r="5.5" fill="#FFB3C6" />
        <circle cx="48" cy="68" r="4.5" fill="#4A3F35" />
        <circle cx="46.8" cy="66.8" r="1.4" fill="#FFFFFF" />
        <circle cx="80" cy="68" r="4.5" fill="#4A3F35" />
        <circle cx="78.8" cy="66.8" r="1.4" fill="#FFFFFF" />
        <ellipse cx="37" cy="78" rx="7.5" ry="4.5" fill="#FF8FAB" opacity="0.58" />
        <ellipse cx="91" cy="78" rx="7.5" ry="4.5" fill="#FF8FAB" opacity="0.58" />
        <path d="M57 77 Q60.5 82 64 77 Q67.5 82 71 77" fill="none" stroke="#4A3F35" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Right: Usagi */}
      <g transform="translate(342, 144)">
        <ellipse cx="64" cy="156" rx="44" ry="10" fill="#4A3F35" opacity="0.09" />
        <ellipse cx="48" cy="30" rx="9" ry="25" transform="rotate(-7 48 30)" fill="#FFE699" stroke="#4A3F35" strokeWidth="3.2" />
        <ellipse cx="80" cy="30" rx="9" ry="25" transform="rotate(7 80 30)" fill="#FFE699" stroke="#4A3F35" strokeWidth="3.2" />
        {/* Energetic raised arms & feet */}
        <ellipse cx="26" cy="108" rx="10" ry="7" transform="rotate(-35 26 108)" fill="#FFE699" stroke="#4A3F35" strokeWidth="3" />
        <ellipse cx="102" cy="108" rx="10" ry="7" transform="rotate(35 102 108)" fill="#FFE699" stroke="#4A3F35" strokeWidth="3" />
        <ellipse cx="48" cy="148" rx="10" ry="7" fill="#FFE699" stroke="#4A3F35" strokeWidth="3" />
        <ellipse cx="80" cy="148" rx="10" ry="7" fill="#FFE699" stroke="#4A3F35" strokeWidth="3" />
        <ellipse cx="64" cy="118" rx="34" ry="29" fill="#FFE699" stroke="#4A3F35" strokeWidth="3.2" />
        <circle cx="64" cy="76" r="41" fill="#FFE699" stroke="#4A3F35" strokeWidth="3.2" />
        <circle cx="49" cy="72" r="4.3" fill="#4A3F35" />
        <circle cx="79" cy="72" r="4.3" fill="#4A3F35" />
        <ellipse cx="38" cy="81" rx="6.8" ry="4" fill="#FF8FAB" opacity="0.55" />
        <ellipse cx="90" cy="81" rx="6.8" ry="4" fill="#FF8FAB" opacity="0.55" />
        <path d="M57 82 Q64 90 71 82 Z" fill="#FF8FAB" stroke="#4A3F35" strokeWidth="2.3" strokeLinejoin="round" />
      </g>

      {/* Meadow flowers */}
      <g>
        <circle cx="72" cy="336" r="6" fill="#FFFFFF" />
        <circle cx="72" cy="336" r="2.5" fill="#FFD166" />
        <circle cx="152" cy="356" r="6" fill="#FFEBF0" />
        <circle cx="152" cy="356" r="2.5" fill="#FF8FAB" />
        <circle cx="430" cy="346" r="6" fill="#FFFFFF" />
        <circle cx="430" cy="346" r="2.5" fill="#FFD166" />
        <circle cx="492" cy="330" r="5" fill="#FFEBF0" />
        <circle cx="492" cy="330" r="2.2" fill="#FF8FAB" />
      </g>
    </svg>
  );
};

export const WorldviewEmblem: React.FC<{ tabId: WorldviewTabId }> = ({ tabId }) => {
  if (tabId === 'subjugation') {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" role="img" aria-label="토벌 사스마타 아이콘">
        <circle cx="40" cy="40" r="36" fill="#FFEBF0" />
        <line x1="40" y1="28" x2="40" y2="62" stroke="#C93B61" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M26 18 Q40 36 54 18" fill="none" stroke="#C93B61" strokeWidth="4.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (tabId === 'weeding') {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" role="img" aria-label="제초 새싹 아이콘">
        <circle cx="40" cy="40" r="36" fill="#EBF7EE" />
        <path d="M40 58 V32" stroke="#4A7C59" strokeWidth="4" strokeLinecap="round" />
        <path d="M40 38 C26 36, 22 24, 34 22 C40 21, 40 31, 40 38 Z" fill="#8FB996" stroke="#4A3F35" strokeWidth="2.2" />
        <path d="M40 34 C54 32, 58 20, 46 18 C40 17, 40 27, 40 34 Z" fill="#A3CFA9" stroke="#4A3F35" strokeWidth="2.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" role="img" aria-label="랭킹 별 배지 아이콘">
      <circle cx="40" cy="40" r="36" fill="#FFF7DC" />
      <path
        d="M40 17 L46.5 30.5 L61.5 32.6 L50.7 43.1 L53.3 58 L40 50.9 L26.7 58 L29.3 43.1 L18.5 32.6 L33.5 30.5 Z"
        fill="#FFD166"
        stroke="#4A3F35"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
};
