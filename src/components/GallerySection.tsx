import React, { useState } from 'react';
import { Heart, ImageOff, ImagePlus, Trash2, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryCategory, GalleryItem } from '../data/archiveData';
import {
  createCustomGalleryItem,
  filterGalleryItems,
  GalleryFilter,
  validateCustomGalleryInput,
} from '../utils/archiveLogic';
import { readImageAsDataUrl } from '../utils/imageFileReader';

interface GallerySectionProps {
  customItems: GalleryItem[];
  wishlistIds: string[];
  onToggleWishlist: (itemId: string) => void;
  onAddCustomItem: (item: GalleryItem) => void;
  onDeleteCustomItem: (itemId: string) => void;
}

const FILTER_OPTIONS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'scene', label: '명장면' },
  { id: 'goods', label: '굿즈' },
];

const GalleryCard: React.FC<{
  item: GalleryItem;
  isCustom: boolean;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onDeleteCustom?: (id: string) => void;
}> = ({ item, isCustom, isWishlisted, onToggleWishlist, onDeleteCustom }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      data-category={item.category}
      className="group rounded-[24px] bg-white storybook-shadow hover:storybook-shadow-hover border border-[#4A3F35]/8 overflow-hidden transition-all duration-200 hover:-translate-y-1 flex flex-col"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden" style={{ backgroundColor: item.toneBg }}>
        {!imgFailed ? (
          <img
            src={item.imageUrl}
            alt={`${item.title} — ${item.subtitle}`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#7D6D61]">
            <ImageOff className="w-8 h-8 mb-2 opacity-60" aria-hidden="true" />
            <p className="font-display text-base text-[#4A3F35]">{item.title}</p>
          </div>
        )}

        <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
          {isCustom && onDeleteCustom && (
            <button
              type="button"
              onClick={() => onDeleteCustom(item.id)}
              aria-label={`${item.title} 삭제하기`}
              className="w-10 h-10 rounded-[24px] inline-flex items-center justify-center bg-white/95 text-[#7D6D61] hover:text-[#B22E52] hover:bg-[#FFEBF0] shadow-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C93B61]"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() => onToggleWishlist(item.id)}
            aria-pressed={isWishlisted}
            aria-label={`${item.title} ${isWishlisted ? '찜 해제하기' : '찜하기'}`}
            className={`w-11 h-11 rounded-[24px] inline-flex items-center justify-center shadow-sm transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C93B61] ${
              isWishlisted
                ? 'bg-[#C93B61] text-white scale-105'
                : 'bg-white/95 text-[#4A3F35] hover:bg-[#FFEBF0]'
            }`}
          >
            <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs font-medium text-[#8C7A6E]">
            {item.categoryLabel} <span aria-hidden="true">·</span> {item.meta}
          </p>
          <h3 className="mt-1.5 font-display text-xl text-[#4A3F35]">{item.title}</h3>
          <p className="mt-2 text-sm text-[#5C4F45] leading-relaxed">{item.description}</p>
        </div>

        <p className="mt-4 pt-3 border-t border-[#4A3F35]/8 text-xs font-medium text-[#7D6D61]">
          {isWishlisted ? '내 위시리스트에 담김' : item.subtitle}
        </p>
      </div>
    </article>
  );
};

export const GallerySection: React.FC<GallerySectionProps> = ({
  customItems,
  wishlistIds,
  onToggleWishlist,
  onAddCustomItem,
  onDeleteCustomItem,
}) => {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [onlyWishlisted, setOnlyWishlisted] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<GalleryCategory>('scene');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newImageDataUrl, setNewImageDataUrl] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<{ title?: string; image?: string }>({});

  const allItems = [...customItems, ...GALLERY_ITEMS];
  const customIdSet = new Set(customItems.map((c) => c.id));
  const visibleItems = filterGalleryItems(allItems, filter, onlyWishlisted, wishlistIds);

  const handleUploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readImageAsDataUrl(file);
      setNewImageDataUrl(dataUrl);
      setFormErrors((prev) => ({ ...prev, image: undefined }));
    } catch (err) {
      setNewImageDataUrl(null);
      setFormErrors((prev) => ({
        ...prev,
        image: err instanceof Error ? err.message : '이미지 읽기에 실패했어요.',
      }));
    }
  };

  const handleSubmitCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCustomGalleryInput(newTitle, newImageDataUrl);
    if (!validation.valid || !newImageDataUrl) {
      setFormErrors(validation.errors);
      return;
    }

    const item = createCustomGalleryItem(newTitle, newCategory, newSubtitle, newImageDataUrl);
    onAddCustomItem(item);
    setNewTitle('');
    setNewSubtitle('');
    setNewImageDataUrl(null);
    setFormErrors({});
    setUploadOpen(false);
  };

  return (
    <section id="gallery" className="py-16 sm:py-20 bg-[#FFFDF7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#9A5B6B] mb-2">
              03 · 명장면 & 굿즈
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#4A3F35] tracking-tight text-balance">
              마음에 담고 싶은 순간과 포근한 굿즈
            </h2>
            <p className="mt-3 text-base text-[#6E5E53] leading-relaxed">
              카테고리별로 살펴보거나 소장 중인 치이카와 짤·사진을 직접 추가해 위시리스트를 꾸며 보세요.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Category Filter Buttons */}
            <div
              role="group"
              aria-label="갤러리 카테고리 필터"
              className="inline-flex p-1.5 rounded-[24px] bg-[#FFEBF0]/70"
            >
              {FILTER_OPTIONS.map((opt) => {
                const active = filter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFilter(opt.id)}
                    aria-pressed={active}
                    className={`px-4 py-2 text-sm font-bold rounded-[20px] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C93B61] ${
                      active
                        ? 'bg-white text-[#4A3F35] shadow-xs'
                        : 'text-[#6E5E53] hover:text-[#4A3F35]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Wishlist Counter & Quick Filter */}
            <button
              type="button"
              onClick={() => setOnlyWishlisted((prev) => !prev)}
              aria-pressed={onlyWishlisted}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold rounded-[24px] border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C93B61] ${
                onlyWishlisted
                  ? 'bg-[#C93B61] text-white border-[#C93B61]'
                  : 'bg-white text-[#4A3F35] border-[#4A3F35]/15 hover:bg-[#FFEBF0]/50'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${onlyWishlisted || wishlistIds.length > 0 ? 'fill-current text-[#FF8FAB]' : ''} ${
                  onlyWishlisted ? 'text-white' : ''
                }`}
                aria-hidden="true"
              />
              <span className="tabular-nums">찜한 항목 {wishlistIds.length}</span>
            </button>

            {/* Upload User's Own Chiikawa Image/GIF */}
            <button
              type="button"
              onClick={() => setUploadOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-[#4A3F35] bg-[#FFD166] hover:bg-[#FFC43D] rounded-[24px] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#4A3F35]"
            >
              <ImagePlus className="w-4 h-4" aria-hidden="true" />
              <span>짤/이미지 추가</span>
            </button>
          </div>
        </div>

        {visibleItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item) => (
              <GalleryCard
                key={item.id}
                item={item}
                isCustom={customIdSet.has(item.id)}
                isWishlisted={wishlistIds.includes(item.id)}
                onToggleWishlist={onToggleWishlist}
                onDeleteCustom={onDeleteCustomItem}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-[24px] bg-[#FFEBF0]/40 p-12 text-center border border-[#4A3F35]/8">
            <p className="font-display text-xl text-[#4A3F35]">
              아직 선택한 조건의 찜한 항목이 없어요
            </p>
            <p className="mt-2 text-sm text-[#6E5E53]">
              전체 보기로 돌아가서 마음에 드는 명장면이나 굿즈의 하트를 눌러 보세요.
            </p>
            <button
              type="button"
              onClick={() => {
                setOnlyWishlisted(false);
                setFilter('all');
              }}
              className="mt-5 px-5 py-2.5 text-sm font-bold text-[#4A3F35] bg-[#FFD166] hover:bg-[#FFC43D] rounded-[24px] transition-colors cursor-pointer"
            >
              전체 카드 보기
            </button>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {uploadOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A3F35]/45 backdrop-blur-xs"
          onClick={() => setUploadOpen(false)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="upload-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-[24px] bg-[#FFFDF7] p-6 sm:p-8 storybook-shadow border border-[#4A3F35]/12"
          >
            <button
              type="button"
              onClick={() => setUploadOpen(false)}
              aria-label="이미지 추가 창 닫기"
              className="absolute top-5 right-5 w-10 h-10 rounded-[24px] inline-flex items-center justify-center text-[#4A3F35] bg-[#FFEBF0] hover:bg-[#FFD6E0] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <h3 id="upload-modal-title" className="font-display text-2xl text-[#4A3F35]">
              내 치이카와 짤·이미지 추가
            </h3>
            <p className="mt-1.5 text-xs text-[#6E5E53] leading-relaxed">
              소장 중인 애니 캡처, GIF 짤, 굿즈 사진을 올리면 이 브라우저의 갤러리에 바로 저장돼요.
            </p>

            <form onSubmit={handleSubmitCustom} noValidate className="mt-5 space-y-4">
              <div>
                <label htmlFor="custom-img-file" className="block text-sm font-bold text-[#4A3F35] mb-1.5">
                  이미지 파일 (JPG, PNG, GIF · 2MB 이하)
                </label>
                <input
                  id="custom-img-file"
                  type="file"
                  accept="image/*"
                  onChange={handleUploadFile}
                  className="block w-full text-xs text-[#5C4F45] file:mr-3 file:py-2 file:px-4 file:rounded-[18px] file:border-0 file:text-xs file:font-bold file:bg-[#FFEBF0] file:text-[#4A3F35] hover:file:bg-[#FFD6E0] cursor-pointer"
                />
                {formErrors.image && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#B22E52]">
                    {formErrors.image}
                  </p>
                )}
              </div>

              {newImageDataUrl && (
                <div className="aspect-[4/3] w-full rounded-[18px] overflow-hidden border border-[#4A3F35]/10 bg-white">
                  <img
                    src={newImageDataUrl}
                    alt="업로드 미리보기"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div>
                <label htmlFor="custom-img-category" className="block text-sm font-bold text-[#4A3F35] mb-1.5">
                  카테고리
                </label>
                <select
                  id="custom-img-category"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as GalleryCategory)}
                  className="w-full px-4 py-2.5 text-sm text-[#4A3F35] bg-white border border-[#4A3F35]/18 rounded-[18px] focus:outline-none focus:border-[#C93B61]"
                >
                  <option value="scene">명장면</option>
                  <option value="goods">굿즈</option>
                </select>
              </div>

              <div>
                <label htmlFor="custom-img-title" className="block text-sm font-bold text-[#4A3F35] mb-1.5">
                  제목
                </label>
                <input
                  id="custom-img-title"
                  type="text"
                  maxLength={40}
                  value={newTitle}
                  onChange={(e) => {
                    setNewTitle(e.target.value);
                    if (formErrors.title) setFormErrors((prev) => ({ ...prev, title: undefined }));
                  }}
                  placeholder="예: 우사기 우라 짤"
                  className="w-full px-4 py-2.5 text-sm text-[#4A3F35] bg-white border border-[#4A3F35]/18 rounded-[18px] focus:outline-none focus:border-[#C93B61]"
                />
                {formErrors.title && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#B22E52]">
                    {formErrors.title}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="custom-img-subtitle" className="block text-sm font-bold text-[#4A3F35] mb-1.5">
                  한 줄 설명 (선택)
                </label>
                <input
                  id="custom-img-subtitle"
                  type="text"
                  maxLength={80}
                  value={newSubtitle}
                  onChange={(e) => setNewSubtitle(e.target.value)}
                  placeholder="예: 기분이 좋아지는 최애 장면"
                  className="w-full px-4 py-2.5 text-sm text-[#4A3F35] bg-white border border-[#4A3F35]/18 rounded-[18px] focus:outline-none focus:border-[#C93B61]"
                />
              </div>

              <button
                type="submit"
                className="w-full px-5 py-3 text-sm font-bold text-[#FFFDF7] bg-[#C93B61] hover:bg-[#B22E52] rounded-[24px] transition-colors cursor-pointer"
              >
                갤러리에 추가하기
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
