'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { X, Search, Check, Star } from 'lucide-react';
import { getLocaleFromPathname, type SupportedLocale } from '@/i18n/config';
import { scoreSmartMatch } from '@/utils/smartSearchMatcher';

export interface FoodSelectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (foodId: string) => void;
  title: string;
  currentFoodId?: string;
  locale?: SupportedLocale;
  allFoods: Array<{
    id: string;
    name: string;
    enName?: string;
    category: string;
    enCategory?: string;
    image: string;
    calories: string;
    rating: number;
  }>;
}

export const FoodSelectModal: React.FC<FoodSelectModalProps> = ({
  isOpen,
  onClose,
  onSelect,
  title,
  currentFoodId,
  locale: propLocale,
  allFoods,
}) => {
  const pathname = usePathname() || '/';
  const activeLocale = propLocale ?? getLocaleFromPathname(pathname);
  const isEs = activeLocale === 'es';
  const isHi = activeLocale === 'hi';
  const isTa = activeLocale === 'ta';
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const inputRef = useRef<HTMLInputElement>(null);

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    allFoods.forEach((f) => {
      if (f.category) set.add(f.category);
    });
    return ['All', ...Array.from(set).sort()];
  }, [allFoods]);

  // Filter foods by query and category
  const filteredFoods = useMemo(() => {
    const q = searchQuery.trim();
    return allFoods.filter((food) => {
      const matchesCategory = selectedCategory === 'All' || food.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        scoreSmartMatch(q, {
          name: food.name,
          secondary: [
            food.enName || '',
            food.category,
            food.enCategory || '',
            food.id.replace(/-/g, ' '),
          ],
        }).score > 0
      );
    });
  }, [allFoods, searchQuery, selectedCategory]);

  useEffect(() => {
    if (!isOpen) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      inputRef.current?.focus();
    }, 50);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previousFocus?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="food-select-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 w-full max-w-2xl max-h-[85vh] rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-scale-in"
      >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-slate-800/50">
          <div>
            <h2 id="food-select-modal-title" className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              {title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isTa
                ? `எங்கள் ஆரோக்கியப் பட்டியலில் உள்ள ${allFoods.length} சரிபார்க்கப்பட்ட உணவுகளிலிருந்து தேர்ந்தெடுக்கவும்`
                : isHi
                ? `हमारी स्वस्थ सूची के ${allFoods.length} सत्यापित खाद्य पदार्थों में से चुनें`
                : isEs
                ? `Elige entre ${allFoods.length} alimentos verificados de nuestro catálogo saludable`
                : `Select from ${allFoods.length} verified foods in our healthy catalog`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isTa ? 'உணவுத் தேர்வை மூடு' : isHi ? 'खाद्य चयन बंद करें' : isEs ? 'Cerrar selección de alimentos' : 'Close food selection'}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X aria-hidden="true" className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar & Category Filter Bar */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 space-y-3 bg-white dark:bg-slate-900">
          <div className="relative">
            <Search aria-hidden="true" className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={inputRef}
              type="search"
              aria-label={isTa ? `${title} என்பதில் தேடுக` : isHi ? `${title} में खोजें` : isEs ? `Buscar en ${title}` : `Search ${title}`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isTa
                  ? 'உணவுப் பெயரால் தேடுக (எ.கா. பாதாம், சியா, பசலைக்கீரை, சால்மன்)...'
                  : isHi
                  ? 'नाम से खाद्य पदार्थ खोजें (जैसे बादाम, चिया, पालक, सैल्मन)...'
                  : isEs
                  ? 'Buscar alimento por nombre (ej. almendras, chía, espinaca, salmón)...'
                  : 'Search food by name (e.g. pecans, chia, spinach, salmon)...'
              }
              className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                aria-label={isTa ? 'தேடலை அழி' : isHi ? 'खोज साफ़ करें' : isEs ? 'Limpiar búsqueda' : 'Clear search'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 text-[11px] font-bold">
            {categories.slice(0, 10).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat === 'All' ? (isTa ? 'அனைத்தும்' : isHi ? 'सभी' : isEs ? 'Todos' : 'All') : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Food Items Grid / List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          {filteredFoods.length === 0 ? (
            <div className="text-center py-12 space-y-2">
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                {isTa
                  ? `"${searchQuery}" என்பதற்குப் பொருத்தமான உணவு எதுவும் கிடைக்கவில்லை`
                  : isHi
                  ? `"${searchQuery}" के लिए कोई मिलता-जुलता आहार नहीं मिला`
                  : isEs
                  ? `No se encontraron alimentos para "${searchQuery}"`
                  : `No matching foods found for "${searchQuery}"`}
              </p>
              <p className="text-xs text-slate-500">
                {isTa
                  ? '"கொட்டைகள்", "பெர்ரி", "கீரை" போன்ற பொதுச் சொற்களைத் தேடுங்கள் அல்லது வடிகட்டிகளை நீக்குங்கள்.'
                  : isHi
                  ? '"मेवे", "बेरी", "हरी पत्तेदार" जैसे सामान्य शब्द खोजें या फ़िल्टर हटाएँ।'
                  : isEs
                  ? 'Prueba buscar términos generales como "frutos secos", "bayas", "hojas verdes" o limpia los filtros.'
                  : 'Try searching for general terms like "nuts", "berry", "leafy", or clear filters.'}
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-2 px-4 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 text-xs font-bold hover:underline"
              >
                {isTa ? 'வடிகட்டிகளை மீட்டமை' : isHi ? 'फ़िल्टर रीसेट करें' : isEs ? 'Restablecer filtros' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {filteredFoods.map((food, idx) => {
                const isSelected = currentFoodId === food.id;
                return (
                  <button
                    key={`${food.category || 'cat'}-${food.id}-${idx}`}
                    onClick={() => {
                      onSelect(food.id);
                      onClose();
                    }}
                    className={`flex items-center gap-3 p-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-50/80 dark:bg-emerald-950/60 border-emerald-500 ring-1 ring-emerald-500'
                        : 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-white dark:bg-slate-700 shrink-0 border border-slate-100 dark:border-slate-700 p-1 flex items-center justify-center">
                      <img
                        src={food.image}
                        alt={food.name}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/fruits/images/apple.webp';
                        }}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white line-clamp-2 leading-snug">
                          {food.name}
                        </h4>
                        {isSelected && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                        <span className="truncate">{food.category}</span>
                        <span>•</span>
                        <span className="flex items-center gap-0.5 text-amber-500 font-bold">
                          <Star className="w-2.5 h-2.5 fill-amber-500" />
                          {food.rating}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
