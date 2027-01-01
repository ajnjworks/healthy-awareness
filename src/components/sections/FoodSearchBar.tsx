'use client';

import React, { useState } from 'react';
import { POPULAR_TAGS } from '../../data/foodsData';
import type { SupportedLocale } from '../../i18n/config';
import { getDictionary } from '../../i18n/getDictionary';
import { useVegMode } from '../../utils/vegMode';
import { SearchAutocomplete } from '../search/SearchAutocomplete';

const NON_VEG_TAG_QUERIES = new Set([
  'egg',
  'eggs',
  'chicken',
  'fish',
  'fishes',
  'salmon',
  'meat',
  'meats',
  'mutton',
  'pork',
  'beef',
  'prawn',
  'shrimp',
]);

const VEG_REPLACEMENT_TAGS: Record<SupportedLocale, { label: string; query: string }[]> = {
  en: [
    { label: 'Apple', query: 'Apple' },
    { label: 'Walnuts', query: 'Walnuts' },
  ],
  es: [
    { label: 'Manzana', query: 'Apple' },
    { label: 'Nueces', query: 'Walnuts' },
  ],
  hi: [
    { label: 'सेब', query: 'Apple' },
    { label: 'अखरोट', query: 'Walnuts' },
  ],
  ta: [
    { label: 'ஆப்பிள்', query: 'Apple' },
    { label: 'அக்ரூட்', query: 'Walnuts' },
  ],
};

interface FoodSearchBarProps {
  onSearch: (query: string) => void;
  activeQuery: string;
  locale?: SupportedLocale;
}

export const FoodSearchBar: React.FC<FoodSearchBarProps> = ({ onSearch, activeQuery, locale = 'en' }) => {
  const dict = getDictionary(locale);
  const [vegOnly] = useVegMode();
  const [inputVal, setInputVal] = useState(activeQuery);

  const handleTagClick = (query: string) => {
    setInputVal(query);
    onSearch(query);
  };

  const baseTags =
    locale !== 'en' && 'popularSearchTags' in dict
      ? (dict as { popularSearchTags: { label: string; query: string }[] }).popularSearchTags
      : POPULAR_TAGS.map((tag) => ({ label: tag, query: tag }));

  const searchTags = vegOnly
    ? [
        ...baseTags.filter((t) => !NON_VEG_TAG_QUERIES.has(t.query.toLowerCase().trim())),
        ...(VEG_REPLACEMENT_TAGS[locale] || VEG_REPLACEMENT_TAGS.en),
      ].slice(0, baseTags.length)
    : baseTags;

  return (
    <div className="w-full space-y-3">
      {/* Search Input Container with Live Auto-Suggestions */}
      <SearchAutocomplete
        value={inputVal}
        onChange={setInputVal}
        onSubmitQuery={onSearch}
        placeholder={dict.search.placeholder}
        ariaLabel={dict.search.placeholder}
        inputWrapperClassName="w-full max-w-xl"
        formClassName="relative flex items-center w-full"
        iconClassName="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none"
        inputClassName="w-full pl-12 pr-14 py-3.5 sm:py-4 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-sm sm:text-base font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all"
        submitButtonClassName="absolute right-2 p-2.5 sm:p-3 rounded-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white transition-all shadow-xs cursor-pointer"
        submitIconClassName="w-4 h-4 sm:w-5 sm:h-5"
        submitAriaLabel={dict.search.search}
        dropdownAlign="full"
      />

      {/* Popular Chips */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
        <span className="font-semibold text-slate-600 dark:text-slate-300 mr-1">{dict.search.popularPrefix}</span>
        {searchTags.map((tag) => {
          const isSelected = activeQuery.toLowerCase() === tag.query.toLowerCase();
          return (
            <button
              key={tag.query}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleTagClick(tag.query)}
              className={`px-3 py-1 rounded-full font-medium transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-emerald-50 dark:hover:bg-slate-700/60 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {tag.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
