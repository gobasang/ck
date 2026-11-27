import React from 'react';
import { CharacterProfile } from '../data/archiveData';
import { CharacterPortrait } from './CharacterPortrait';

interface CharactersSectionProps {
  characters: CharacterProfile[];
  onSelectCharacter: (character: CharacterProfile) => void;
}

export const CharactersSection: React.FC<CharactersSectionProps> = ({
  characters,
  onSelectCharacter,
}) => {
  return (
    <section id="characters" className="py-16 sm:py-20 bg-[#FFFDF7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-medium text-[#9A5B6B] mb-2">
            01 · 캐릭터 도감
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-[#4A3F35] tracking-tight text-balance">
            개성 넘치는 여섯 친구들의 프로필
          </h2>
          <p className="mt-3 text-base text-[#6E5E53] leading-relaxed">
            카드를 클릭하면 각 캐릭터의 성격, 사용 무기, 대표 명대사 말풍선을 보고 소장 중인 짤로 이미지도 바꿀 수 있어요.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {characters.map((character) => (
            <button
              key={character.id}
              type="button"
              onClick={() => onSelectCharacter(character)}
              aria-label={`${character.name} 상세 정보 보기`}
              className="group text-left w-full rounded-[24px] bg-white p-6 storybook-shadow hover:storybook-shadow-hover border border-[#4A3F35]/8 transition-all duration-200 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B61] cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div
                  className="w-full aspect-square max-h-60 rounded-[18px] overflow-hidden mb-5"
                  style={{ backgroundColor: character.surfaceTint }}
                >
                  <CharacterPortrait
                    character={character}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    fallbackClassName="w-32 h-32"
                  />
                </div>

                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl text-[#4A3F35]">{character.name}</h3>
                  <span className="text-xs font-medium text-[#7D6D61] whitespace-nowrap">
                    {character.subName}
                  </span>
                </div>

                <p className="mt-2 text-xs text-[#8C7A6E]">
                  생일 {character.birthday} <span aria-hidden="true">·</span> {character.weapon}
                </p>

                <p className="mt-3 text-sm text-[#5C4F45] leading-relaxed">
                  {character.shortDesc}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#4A3F35]/8 flex items-center justify-between text-sm font-bold text-[#9A3A54]">
                <span>프로필 & 명대사 보기</span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
