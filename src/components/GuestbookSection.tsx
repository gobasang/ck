import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { CharacterId, CharacterProfile, GuestbookEntry } from '../data/archiveData';
import { validateGuestbookInput } from '../utils/archiveLogic';
import { CharacterPortrait } from './CharacterPortrait';

interface GuestbookSectionProps {
  characters: CharacterProfile[];
  entries: GuestbookEntry[];
  onAddEntry: (nickname: string, favoriteCharacterId: CharacterId, message: string) => void;
}

export const GuestbookSection: React.FC<GuestbookSectionProps> = ({
  characters,
  entries,
  onAddEntry,
}) => {
  const [nickname, setNickname] = useState('');
  const [favoriteCharacterId, setFavoriteCharacterId] = useState<CharacterId>('chiikawa');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ nickname?: string; message?: string }>({});
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateGuestbookInput(nickname, message);
    if (!result.valid) {
      setErrors(result.errors);
      setSubmittedNotice(null);
      return;
    }

    onAddEntry(nickname, favoriteCharacterId, message);
    setNickname('');
    setMessage('');
    setErrors({});
    setSubmittedNotice('응원 메시지가 방명록에 등록되었어요!');
  };

  return (
    <section id="guestbook" className="py-16 sm:py-20 bg-[#EBF7EE]/55">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#4A7C59] mb-2">
            04 · 팬 방명록
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-[#4A3F35] tracking-tight text-balance">
            작은 친구들에게 따뜻한 응원 한마디
          </h2>
          <p className="mt-3 text-base text-[#5C4F45] leading-relaxed">
            가장 좋아하는 친구를 고르고 응원 메시지를 남기면 이 브라우저에 소중히 기록됩니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Column */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-5 rounded-[24px] bg-white p-6 sm:p-8 storybook-shadow border border-[#4A3F35]/8 space-y-5"
          >
            <div>
              <label htmlFor="guest-nickname" className="block text-sm font-bold text-[#4A3F35] mb-1.5">
                닉네임
              </label>
              <input
                id="guest-nickname"
                type="text"
                maxLength={20}
                value={nickname}
                onChange={(e) => {
                  setNickname(e.target.value);
                  if (errors.nickname) {
                    setErrors((prev) => ({ ...prev, nickname: undefined }));
                  }
                }}
                placeholder="예: 말랑한치이"
                aria-invalid={Boolean(errors.nickname)}
                aria-describedby={errors.nickname ? 'nickname-error' : undefined}
                className="w-full px-4 py-3 text-sm text-[#4A3F35] bg-[#FFFDF7] border border-[#4A3F35]/18 rounded-[18px] focus:outline-none focus:border-[#C93B61] focus:ring-2 focus:ring-[#FF8FAB]/30"
              />
              {errors.nickname && (
                <p id="nickname-error" role="alert" className="mt-1.5 text-xs font-medium text-[#B22E52]">
                  {errors.nickname}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="guest-character" className="block text-sm font-bold text-[#4A3F35] mb-1.5">
                최애 캐릭터
              </label>
              <select
                id="guest-character"
                value={favoriteCharacterId}
                onChange={(e) => setFavoriteCharacterId(e.target.value as CharacterId)}
                className="w-full px-4 py-3 text-sm text-[#4A3F35] bg-[#FFFDF7] border border-[#4A3F35]/18 rounded-[18px] focus:outline-none focus:border-[#C93B61] focus:ring-2 focus:ring-[#FF8FAB]/30"
              >
                {characters.map((char) => (
                  <option key={char.id} value={char.id}>
                    {char.name} ({char.subName})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="guest-message" className="block text-sm font-bold text-[#4A3F35]">
                  응원 메시지
                </label>
                <span className="text-xs text-[#8C7A6E] tabular-nums">{message.length} / 200</span>
              </div>
              <textarea
                id="guest-message"
                rows={4}
                maxLength={200}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) {
                    setErrors((prev) => ({ ...prev, message: undefined }));
                  }
                }}
                placeholder="친구들에게 전하고 싶은 따뜻한 말을 적어 주세요."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className="w-full px-4 py-3 text-sm text-[#4A3F35] bg-[#FFFDF7] border border-[#4A3F35]/18 rounded-[18px] resize-none focus:outline-none focus:border-[#C93B61] focus:ring-2 focus:ring-[#FF8FAB]/30"
              />
              {errors.message && (
                <p id="message-error" role="alert" className="mt-1.5 text-xs font-medium text-[#B22E52]">
                  {errors.message}
                </p>
              )}
            </div>

            {submittedNotice && (
              <p role="status" aria-live="polite" className="text-sm font-medium text-[#2F6F44]">
                {submittedNotice}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold text-[#FFFDF7] bg-[#C93B61] hover:bg-[#B22E52] rounded-[24px] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A3F35]"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>남기기</span>
            </button>
          </form>

          {/* Entries Feed Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between px-1">
              <h3 className="font-display text-xl text-[#4A3F35]">
                최근 응원 기록 <span className="text-[#9A3A54] tabular-nums">{entries.length}</span>
              </h3>
            </div>

            <ul className="space-y-4" aria-label="팬 방명록 목록">
              {entries.map((entry) => {
                const favChar =
                  characters.find((c) => c.id === entry.favoriteCharacterId) ?? characters[0];
                return (
                  <li
                    key={entry.id}
                    className="rounded-[24px] bg-white p-5 sm:p-6 storybook-shadow border border-[#4A3F35]/8 flex items-start gap-4"
                  >
                    <div
                      className="w-14 h-14 rounded-[18px] overflow-hidden shrink-0 border border-[#4A3F35]/8"
                      style={{ backgroundColor: favChar.surfaceTint }}
                    >
                      <CharacterPortrait
                        character={favChar}
                        className="w-full h-full object-cover"
                        fallbackClassName="w-12 h-12"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-bold text-[#4A3F35]">
                          {entry.nickname}{' '}
                          <span className="font-normal text-xs text-[#7D6D61]">
                            <span aria-hidden="true">·</span> 최애 {favChar.name}
                          </span>
                        </p>
                        <time className="text-xs text-[#8C7A6E] tabular-nums">
                          {entry.createdAt}
                        </time>
                      </div>
                      <p className="mt-2 text-sm text-[#5C4F45] leading-relaxed break-words">
                        {entry.message}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
