import React, { useEffect, useRef, useState } from 'react';
import { ImagePlus, MessageCircle, RotateCcw, X } from 'lucide-react';
import { CharacterId, CharacterProfile } from '../data/archiveData';
import { nextQuoteIndex } from '../utils/archiveLogic';
import { readImageAsDataUrl } from '../utils/imageFileReader';
import { CharacterPortrait } from './CharacterPortrait';

interface CharacterModalProps {
  character: CharacterProfile | null;
  hasCustomImage: boolean;
  onUploadCharacterImage: (characterId: CharacterId, dataUrl: string) => void;
  onResetCharacterImage: (characterId: CharacterId) => void;
  onClose: () => void;
}

export const CharacterModal: React.FC<CharacterModalProps> = ({
  character,
  hasCustomImage,
  onUploadCharacterImage,
  onResetCharacterImage,
  onClose,
}) => {
  const [quoteIdx, setQuoteIdx] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setQuoteIdx(null);
    setUploadError(null);
  }, [character?.id]);

  useEffect(() => {
    if (!character) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [character, onClose]);

  if (!character) {
    return null;
  }

  const handleToggleQuote = () => {
    setQuoteIdx((prev) => nextQuoteIndex(prev, character.quotes.length));
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      setUploadError(null);
      const dataUrl = await readImageAsDataUrl(file);
      onUploadCharacterImage(character.id, dataUrl);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : '이미지 업로드에 실패했어요.');
    }
  };

  const activeQuote = quoteIdx !== null ? character.quotes[quoteIdx] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A3F35]/45 backdrop-blur-xs"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-character-name"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-[24px] bg-[#FFFDF7] p-6 sm:p-8 storybook-shadow border border-[#4A3F35]/12 max-h-[90vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="상세 정보 닫기"
          className="absolute top-5 right-5 w-10 h-10 rounded-[24px] inline-flex items-center justify-center text-[#4A3F35] bg-[#FFEBF0] hover:bg-[#FFD6E0] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C93B61]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center text-center pt-2">
          {/* Animated Quote Speech Bubble */}
          <div className="min-h-14 flex items-center justify-center mb-3">
            {activeQuote ? (
              <div
                key={`${character.id}-${quoteIdx}`}
                role="status"
                aria-live="polite"
                className="animate-bubble-pop relative px-5 py-2.5 rounded-[24px] bg-white border-2 border-[#4A3F35] text-[#4A3F35] font-hand text-2xl font-bold shadow-sm"
              >
                “{activeQuote}”
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-3.5 h-3.5 bg-white border-r-2 border-b-2 border-[#4A3F35] rotate-45"
                />
              </div>
            ) : (
              <p className="text-xs text-[#8C7A6E]">
                아래 버튼을 눌러 {character.name}의 명대사를 확인해 보세요!
              </p>
            )}
          </div>

          <div
            className="w-60 aspect-[4/3] rounded-[24px] overflow-hidden mb-3 p-2 border border-[#4A3F35]/10 flex items-center justify-center"
            style={{ backgroundColor: character.surfaceTint }}
          >
            <CharacterPortrait character={character} className="w-full h-full object-contain" />
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            aria-label={`${character.name} 이미지 파일 선택`}
          />

          <div className="flex flex-wrap items-center justify-center gap-2 mb-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-[#4A3F35] bg-white hover:bg-[#FFEBF0] border border-[#4A3F35]/15 rounded-[20px] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>내 짤/이미지로 변경</span>
            </button>
            {hasCustomImage && (
              <button
                type="button"
                onClick={() => onResetCharacterImage(character.id)}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#7D6D61] hover:text-[#4A3F35] bg-white border border-[#4A3F35]/15 rounded-[20px] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>기본으로 복원</span>
              </button>
            )}
          </div>

          {uploadError && (
            <p role="alert" className="mb-2 text-xs font-medium text-[#B22E52]">
              {uploadError}
            </p>
          )}

          <h3 id="modal-character-name" className="font-display text-3xl text-[#4A3F35]">
            {character.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-[#7D6D61]">{character.subName}</p>
        </div>

        <dl className="mt-6 space-y-3 border-t border-b border-[#4A3F35]/10 py-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="font-bold text-[#7D6D61] shrink-0">생일</dt>
            <dd className="text-[#4A3F35] text-right">{character.birthday}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="font-bold text-[#7D6D61] shrink-0">주 무기 · 특기</dt>
            <dd className="text-[#4A3F35] text-right">{character.weapon}</dd>
          </div>
          <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
            <dt className="font-bold text-[#7D6D61] shrink-0">성격</dt>
            <dd className="text-[#4A3F35] sm:text-right">{character.personality}</dd>
          </div>
        </dl>

        <p className="mt-4 text-sm leading-relaxed text-[#5C4F45]">{character.fullStory}</p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleToggleQuote}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#4A3F35] bg-[#FFD166] hover:bg-[#FFC43D] rounded-[24px] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#4A3F35]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{activeQuote ? '다음 명대사 보기' : '명대사 보기'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-3 text-sm font-bold text-[#4A3F35] bg-[#FFEBF0] hover:bg-[#FFD6E0] rounded-[24px] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#C93B61]"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
