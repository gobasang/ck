import React, { useState } from 'react';
import { WORLDVIEW_GUIDES, WorldviewTabId } from '../data/archiveData';
import { WorldviewEmblem } from './CharacterIllustration';

export const WorldviewSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<WorldviewTabId>('subjugation');
  const currentGuide = WORLDVIEW_GUIDES.find((g) => g.id === activeTab) ?? WORLDVIEW_GUIDES[0];

  return (
    <section id="worldview" className="py-16 sm:py-20 bg-[#FFEBF0]/25">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl rounded-[24px] bg-[#FFFDF7]/88 backdrop-blur-sm p-6 sm:p-7 storybook-shadow border border-[#4A3F35]/8">
            <p className="text-sm font-medium text-[#9A5B6B] mb-2">
              02 · 먼작귀 세계관 가이드
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#4A3F35] tracking-tight text-balance">
              귀엽지만 녹록지 않은 일상의 규칙
            </h2>
            <p className="mt-3 text-base text-[#6E5E53] leading-relaxed">
              갑옷씨들의 의뢰를 받아 제초와 토벌에 나서며, 자격증과 작은 행운으로 하루를 채워 가는 먼작귀 세계를 살펴보세요.
            </p>
          </div>

          {/* Interactive Tab List */}
          <div
            role="tablist"
            aria-label="세계관 설정 탭"
            className="inline-flex p-1.5 rounded-[24px] bg-white storybook-shadow self-start md:self-auto"
          >
            {WORLDVIEW_GUIDES.map((guide) => {
              const isSelected = guide.id === activeTab;
              return (
                <button
                  key={guide.id}
                  type="button"
                  role="tab"
                  id={`tab-${guide.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${guide.id}`}
                  onClick={() => setActiveTab(guide.id)}
                  className={`px-5 py-2.5 text-sm font-bold rounded-[20px] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C93B61] ${
                    isSelected
                      ? 'bg-[#C93B61] text-[#FFFDF7]'
                      : 'text-[#6E5E53] hover:text-[#4A3F35] hover:bg-[#FFFDF7]'
                  }`}
                >
                  {guide.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tab Panel */}
        <div
          role="tabpanel"
          id={`panel-${currentGuide.id}`}
          aria-labelledby={`tab-${currentGuide.id}`}
          className="rounded-[24px] bg-white p-6 sm:p-10 storybook-shadow border border-[#4A3F35]/8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-4">
                <WorldviewEmblem tabId={currentGuide.id} />
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#4A3F35]">
                    {currentGuide.label}
                  </h3>
                  <p className="text-sm font-medium text-[#8C7A6E] mt-0.5">
                    {currentGuide.subtitle}
                  </p>
                </div>
              </div>

              <p className="text-base leading-relaxed text-[#5C4F45]">
                {currentGuide.description}
              </p>

              <p className="pt-4 border-t border-[#4A3F35]/10 text-sm text-[#7D6D61] leading-relaxed">
                <strong className="font-bold text-[#4A3F35]">메모:</strong> {currentGuide.highlightTip}
              </p>
            </div>

            <div className="lg:col-span-7">
              <h4 className="font-display text-lg text-[#4A3F35] mb-4">
                {currentGuide.tableTitle}
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#4A3F35]/12 text-xs font-bold text-[#7D6D61]">
                      <th className="py-3 pr-4 whitespace-nowrap">구분</th>
                      <th className="py-3 pr-4">주요 활동</th>
                      <th className="py-3 pr-4 whitespace-nowrap">특징 · 혜택</th>
                      <th className="py-3 whitespace-nowrap">관련 캐릭터</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#4A3F35]/8 text-sm">
                    {currentGuide.rows.map((row) => (
                      <tr key={row.grade}>
                        <td className="py-3.5 pr-4 font-bold text-[#4A3F35] whitespace-nowrap">
                          {row.grade}
                        </td>
                        <td className="py-3.5 pr-4 text-[#5C4F45]">{row.task}</td>
                        <td className="py-3.5 pr-4 font-medium text-[#9A3A54] tabular-nums whitespace-nowrap">
                          {row.reward}
                        </td>
                        <td className="py-3.5 text-[#7D6D61] whitespace-nowrap">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
