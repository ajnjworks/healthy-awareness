'use client';

import React, { useState } from 'react';
import { POPULAR_TAGS } from '../../data/foodsData';
import type { SupportedLocale } from '../../i18n/config';
import { getDictionary } from '../../i18n/getDictionary';
import { SearchAutocomplete } from '../search/SearchAutocomplete';

interface FoodSearchBarProps {
  onSearch: (query: string) => void;
  activeQuery: string;
  locale?: SupportedLocale;
}

export const FoodSearchBar: React.FC<FoodSearchBarProps> = ({ onSearch, activeQuery, locale = 'en' }) => {
  const dict = getDictionary(locale);
  const [inputVal, setInputVal] = useState(activeQuery);

  const handleTagClick = (query: string) => {
    setInputVal(query);
    onSearch(query);
  };

  const searchTags =
    locale === 'es' && 'popularSearchTags' in dict
      ? (dict as { popularSearchTags: { label: string; query: string }[] }).popularSearchTags
      : POPULAR_TAGS.map((tag) => ({ label: tag, query: tag }));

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
