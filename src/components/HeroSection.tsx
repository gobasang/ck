import React, { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/archiveData';
import { HeroStorybookIllustration } from './CharacterIllustration';

export const HeroSection: React.FC = () => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const scrollToCharacters = () => {
    const el = document.getElementById('characters');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFEBF0]/35 via-transparent to-transparent py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-6 space-y-5 text-center lg:text-left rounded-[28px] bg-[#FFFDF7]/85 backdrop-blur-sm p-6 sm:p-8 storybook-shadow border border-[#4A3F35]/8">
          <p className="text-sm font-medium text-[#8C6E63]">
            먼가 작고 귀여운 녀석 · 먼작귀 팬 아카이브
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.2] tracking-tight text-[#4A3F35] text-balance">
            작고 하찮지만 용감해,
            <br />
            먼작귀 친구들을 만나요
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#6E5E53] max-w-xl mx-auto lg:mx-0">
            제초와 토벌로 보수를 벌어 소소한 간식을 나누어 먹고, 크고 작은 위기
            속에서도 서로를 지켜 내는 &apos;먼가 작고 귀여운 녀석&apos;들의 이야기를 담았습니다.
          </p>
          <div className="pt-2 flex justify-center lg:justify-start">
            <button
              type="button"
              onClick={scrollToCharacters}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-base font-bold text-[#FFFDF7] bg-[#C93B61] hover:bg-[#B22E52] rounded-[24px] storybook-shadow transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A3F35]"
            >
              <span>도감 보러가기</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-[24px] bg-white p-3 sm:p-4 storybook-shadow border border-[#4A3F35]/8">
            {!heroImgFailed ? (
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[#FFEBF0]">
                <img
                  src={HERO_IMAGE_URL}
                  alt="먼작귀의 치이카와, 하치와레, 우사기가 풀밭에서 함께 웃고 있는 일러스트"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <HeroStorybookIllustration />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
