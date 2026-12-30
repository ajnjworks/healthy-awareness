'use client';

import React, { useState, useEffect, useRef, useMemo, useId } from 'react';
import { Search, ArrowRight, X, FolderOpen } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';
import { getLocaleFromPathname, localizePath } from '@/i18n/config';
import { isNonVegCategorySlug, useVegMode } from '@/utils/vegMode';
import {
  loadSearchSuggestions,
  loadSpanishSearchSuggestions,
  loadHindiSearchSuggestions,
  loadTamilSearchSuggestions,
  getRankedSuggestions,
  SearchSuggestionsData,
  SuggestionItem,
} from '../../utils/searchSuggestions';

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
const withBasePath = (src: string) =>
  BASE_PATH && src && src.startsWith('/') && !src.startsWith(`${BASE_PATH}/`)
    ? `${BASE_PATH}${src}`
    : src;

function findAccentInsensitiveIndex(text: string, query: string): number {
  const direct = text.toLowerCase().indexOf(query.toLowerCase());
  if (direct !== -1) return direct;
  const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const qFold = fold(query);
  if (!qFold || text.length < qFold.length) return -1;
  for (let i = 0; i <= text.length - query.length; i++) {
    const slice = text.slice(i, i + query.length);
    if (fold(slice) === qFold) return i;
  }
  return -1;
}

function renderHighlightedText(text: string, query: string): React.ReactNode {
  const q = query.trim();
  if (!q) return text;
  const idx = findAccentInsensitiveIndex(text, q);
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <span className="text-emerald-600 dark:text-emerald-400 font-black">
        {text.slice(idx, idx + q.length)}
      </span>
      {text.slice(idx + q.length)}
    </>
  );
}

export interface SearchAutocompleteProps {
  value?: string;
  onChange?: (val: string) => void;
  onSubmitQuery: (query: string) => void;
  onNavigate?: () => void;
  placeholder: string;
  ariaLabel: string;
  inputName?: string;
  formClassName?: string;
  inputWrapperClassName?: string;
  inputClassName?: string;
  iconClassName?: string;
  submitButtonClassName?: string;
  submitIconClassName?: string;
  submitAriaLabel?: string;
  showSubmitButton?: boolean;
  showClearButton?: boolean;
  onClear?: () => void;
  dropdownAlign?: 'left' | 'right' | 'full';
}

export const SearchAutocomplete: React.FC<SearchAutocompleteProps> = ({
  value: controlledValue,
  onChange: onControlledChange,
  onSubmitQuery,
  onNavigate,
  placeholder,
  ariaLabel,
  inputName,
  formClassName = 'relative flex items-center',
  inputWrapperClassName,
  inputClassName = '',
  iconClassName = 'w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none',
  submitButtonClassName,
  submitIconClassName = 'w-4 h-4',
  submitAriaLabel = 'Submit food search',
  showSubmitButton = true,
  showClearButton = false,
  onClear,
  dropdownAlign = 'full',
}) => {
  const router = useRouter();
  const pathname = usePathname() || '/';
  const activeLocale = getLocaleFromPathname(pathname);
  const isEs = activeLocale === 'es';
  const isHi = activeLocale === 'hi';
  const isTa = activeLocale === 'ta';
  const listboxId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const [internalValue, setInternalValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [loadedIndex, setLoadedIndex] = useState<{ locale: string; data: SearchSuggestionsData } | null>(null);
  const [vegOnly] = useVegMode();
  const suggestionsData = loadedIndex?.locale === activeLocale ? loadedIndex.data : null;

  const query = controlledValue !== undefined ? controlledValue : internalValue;

  const setQuery = (next: string) => {
    if (controlledValue === undefined) {
      setInternalValue(next);
    }
    onControlledChange?.(next);
  };

  const ensureLoaded = () => {
    if (suggestionsData) return;
    const loader = isTa
      ? loadTamilSearchSuggestions()
      : isHi
      ? loadHindiSearchSuggestions()
      : isEs
      ? loadSpanishSearchSuggestions()
      : loadSearchSuggestions();
    loader
      .then((data) => setLoadedIndex({ locale: activeLocale, data }))
      .catch(() => {
        // Non-fatal: fallback to standard form submission if chunk fails to load
      });
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const { categories, foods } = useMemo(() => {
    if (!suggestionsData || !query.trim()) {
      return { categories: [], foods: [] };
    }
    const filteredData = vegOnly
      ? {
          categories: suggestionsData.categories.filter((c) => !isNonVegCategorySlug(c.slug)),
          foods: suggestionsData.foods.filter((f) => !isNonVegCategorySlug(f.cs)),
        }
      : suggestionsData;
    return getRankedSuggestions(filteredData, query, 2, 7);
  }, [suggestionsData, query, vegOnly]);

  const flatItems: SuggestionItem[] = useMemo(() => {
    const list: SuggestionItem[] = [];
    for (const cat of categories) {
      list.push({ kind: 'category', item: cat, href: localizePath(`/healthy-foods/${cat.slug}`, activeLocale) });
    }
    for (const food of foods) {
      list.push({ kind: 'food', item: food, href: localizePath(`/healthy-foods/${food.cs}/${food.id}`, activeLocale) });
    }
    return list;
  }, [categories, foods, activeLocale]);

  const hasDropdown = isOpen && query.trim().length > 0 && suggestionsData !== null;

  useEffect(() => {
    setActiveIndex(-1);
  }, [query]);

  const navigateToSuggestion = (entry: SuggestionItem) => {
    setIsOpen(false);
    onNavigate?.();
    if (entry.kind === 'food') {
      setQuery(entry.item.n);
    } else {
      setQuery('');
    }
    router.push(entry.href);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (hasDropdown && activeIndex >= 0 && flatItems[activeIndex]) {
      navigateToSuggestion(flatItems[activeIndex]);
      return;
    }
    setIsOpen(false);
    const trimmed = query.trim();
    if (trimmed) {
      onNavigate?.();
      onSubmitQuery(trimmed);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!hasDropdown) {
      if (e.key === 'ArrowDown' && query.trim()) {
        ensureLoaded();
        setIsOpen(true);
      }
      return;
    }

    const totalSelectable = flatItems.length + 1; // +1 for "See all search results" footer row

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % totalSelectable);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? totalSelectable - 1 : prev - 1));
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault();
      if (activeIndex < flatItems.length) {
        navigateToSuggestion(flatItems[activeIndex]);
      } else {
        setIsOpen(false);
        onNavigate?.();
        onSubmitQuery(query.trim());
      }
    }
  };

  const dropdownPositionClass =
    dropdownAlign === 'right'
      ? 'right-0 w-[320px] sm:w-[360px]'
      : dropdownAlign === 'left'
      ? 'left-0 w-[320px] sm:w-[360px]'
      : 'left-0 right-0';

  return (
    <div ref={containerRef} className={`relative ${inputWrapperClassName || ''}`}>
      <form role="search" onSubmit={handleSubmit} className={formClassName}>
        <Search aria-hidden="true" className={iconClassName} />
        <input
          name={inputName}
          type="search"
          role="combobox"
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={hasDropdown}
          aria-controls={hasDropdown ? listboxId : undefined}
          aria-activedescendant={
            hasDropdown && activeIndex >= 0 ? `${listboxId}-opt-${activeIndex}` : undefined
          }
          aria-label={ariaLabel}
          placeholder={placeholder}
          value={query}
          onFocus={() => {
            ensureLoaded();
            if (query.trim()) setIsOpen(true);
          }}
          onChange={(e) => {
            ensureLoaded();
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          className={`[&::-webkit-search-cancel-button]:appearance-none ${inputClassName}`}
        />
        {showClearButton && query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setIsOpen(false);
              onClear?.();
            }}
            aria-label={
              isHi
                ? 'खोज साफ़ करें'
                : isEs
                ? 'Limpiar búsqueda'
                : isTa
                ? 'தேடலை அழிக்க'
                : 'Clear search query'
            }
            className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer shrink-0 mr-1"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        {showSubmitButton && (
          <button
            type="submit"
            aria-label={
              isHi && submitAriaLabel === 'Submit food search'
                ? 'आहार खोजें'
                : isEs && submitAriaLabel === 'Submit food search'
                ? 'Buscar alimentos'
                : isTa && submitAriaLabel === 'Submit food search'
                ? 'உணவுகளைத் தேடு'
                : submitAriaLabel
            }
            className={
              submitButtonClassName ||
              'absolute right-2.5 p-1 text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer'
            }
          >
            <ArrowRight aria-hidden="true" className={submitIconClassName} />
          </button>
        )}
      </form>

      {hasDropdown && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={
            isHi
              ? 'खोज सुझाव'
              : isEs
              ? 'Sugerencias de búsqueda'
              : isTa
              ? 'தேடல் பரிந்துரைகள்'
              : 'Search suggestions'
          }
          className={`absolute top-full mt-2 z-[60] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl shadow-slate-900/20 dark:shadow-black/70 border border-slate-200/90 dark:border-slate-700/80 ring-1 ring-slate-950/5 dark:ring-white/10 overflow-hidden ${dropdownPositionClass}`}
        >
          {flatItems.length === 0 ? (
            <div className="px-4 py-4 text-center space-y-1">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {isHi
                  ? `"${query.trim()}" के लिए कोई त्वरित परिणाम नहीं मिला`
                  : isEs
                  ? `No hay coincidencias rápidas para "${query.trim()}"`
                  : isTa
                  ? `"${query.trim()}" என்பதற்கு உடனடி முடிவுகள் இல்லை`
                  : `No instant food matches for "${query.trim()}"`}
              </p>
              <p className="text-[11px] text-slate-400">
                {isHi
                  ? 'लाभ, पोषक तत्व और विवरण खोजने के लिए Enter दबाएँ'
                  : isEs
                  ? 'Presiona Enter para buscar por beneficios, nutrientes y descripciones'
                  : isTa
                  ? 'நன்மைகள், சத்துகள் மற்றும் விவரங்களில் தேட Enter அழுத்தவும்'
                  : 'Press Enter to search across benefits, nutrients & descriptions'}
              </p>
            </div>
          ) : (
            <div className="max-h-[340px] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80">
              {categories.length > 0 && (
                <div className="p-1.5 space-y-0.5 bg-slate-50/60 dark:bg-slate-800/30">
                  <div className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {isHi ? 'श्रेणियाँ' : isEs ? 'Categorías' : isTa ? 'பிரிவுகள்' : 'Categories'}
                  </div>
                  {categories.map((cat, idx) => {
                    const isHighlighted = activeIndex === idx;
                    return (
                      <button
                        key={cat.slug}
                        id={`${listboxId}-opt-${idx}`}
                        role="option"
                        aria-selected={isHighlighted}
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() =>
                          navigateToSuggestion({
                            kind: 'category',
                            item: cat,
                            href: localizePath(`/healthy-foods/${cat.slug}`, activeLocale),
                          })
                        }
                        className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                          isHighlighted
                            ? 'bg-emerald-50 dark:bg-emerald-950/60'
                            : 'hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <div className="w-8 h-8 rounded-lg overflow-hidden bg-white dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 shrink-0 flex items-center justify-center">
                          <img
                            src={withBasePath(cat.image)}
                            alt=""
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none';
                            }}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {renderHighlightedText(cat.label, query)}
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100/80 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold shrink-0">
                          <FolderOpen className="w-3 h-3" aria-hidden="true" />
                          {isHi ? 'श्रेणी' : isEs ? 'Categoría' : isTa ? 'பிரிவு' : 'Category'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {foods.length > 0 && (
                <div className="p-1.5 space-y-0.5">
                  <div className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {isHi ? 'खाद्य पदार्थ व सामग्री' : isEs ? 'Alimentos e Ingredientes' : isTa ? 'உணவுகள் & பொருட்கள்' : 'Foods & Ingredients'}
                  </div>
                  {foods.map((food, fIdx) => {
                    const optIdx = categories.length + fIdx;
                    const isHighlighted = activeIndex === optIdx;

                    return (
                      <button
                        key={`${food.cs}-${food.id}`}
                        id={`${listboxId}-opt-${optIdx}`}
                        role="option"
                        aria-selected={isHighlighted}
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onMouseEnter={() => setActiveIndex(optIdx)}
                        onClick={() =>
                          navigateToSuggestion({
                            kind: 'food',
                            item: food,
                            href: localizePath(`/healthy-foods/${food.cs}/${food.id}`, activeLocale),
                          })
                        }
                        className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                          isHighlighted
                            ? 'bg-emerald-50 dark:bg-emerald-950/60'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <div className="w-9 h-9 rounded-lg overflow-hidden bg-slate-100/80 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 p-0.5 shrink-0 flex items-center justify-center">
                          <img
                            src={withBasePath(food.i)}
                            alt=""
                            loading="lazy"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = withBasePath('/fruits/images/apple.webp');
                            }}
                            className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {renderHighlightedText(food.n, query)}
                          </div>
                          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                            {food.c}
                            {food.b ? ` • ${food.b}` : ''}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Footer: Full search page shortcut */}
          <button
            id={`${listboxId}-opt-${flatItems.length}`}
            role="option"
            aria-selected={activeIndex === flatItems.length}
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onMouseEnter={() => setActiveIndex(flatItems.length)}
            onClick={() => {
              setIsOpen(false);
              onNavigate?.();
              onSubmitQuery(query.trim());
            }}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 border-t border-slate-100 dark:border-slate-800 text-xs font-bold transition-colors cursor-pointer ${
              activeIndex === flatItems.length
                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                : 'bg-slate-50/80 dark:bg-slate-800/40 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50/70 dark:hover:bg-slate-800/80'
            }`}
          >
            <span className="truncate">
              {isHi
                ? `"${query.trim()}" के सभी परिणाम देखें`
                : isEs
                ? `Ver todos los resultados para "${query.trim()}"`
                : isTa
                ? `"${query.trim()}" தேடலின் அனைத்து முடிவுகளையும் காண்க`
                : `Search all results for "${query.trim()}"`}
            </span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0 ml-2" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
};
