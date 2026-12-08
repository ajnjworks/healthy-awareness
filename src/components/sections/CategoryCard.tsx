import React from 'react';
import { FoodCategory } from '../../types/food';

interface CategoryCardProps {
  category: FoodCategory;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  isSelected,
  onSelect,
}) => {
  return (
    <button
      onClick={() => onSelect(category.id)}
      className={`flex flex-col items-center justify-between p-2.5 sm:p-3 rounded-2xl transition-all duration-300 group cursor-pointer w-full h-full text-center ${
        isSelected
          ? 'bg-emerald-50 dark:bg-emerald-950/60 border-2 border-emerald-400 dark:border-emerald-500 shadow-xs'
          : 'bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm hover:shadow-md'
      }`}
    >
      <div className="relative w-full h-24 sm:h-28 mb-2 rounded-xl overflow-hidden shrink-0 bg-slate-100/70 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 p-1 flex items-center justify-center">
        <img
          src={category.image}
          alt={category.name}
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/fruits/images/apple.webp';
          }}
          className="w-full h-full object-contain scale-[1.15] group-hover:scale-[1.22] transition-transform duration-300 mix-blend-multiply dark:mix-blend-normal rounded-xl"
        />
      </div>
      <span
        className={`text-xs sm:text-sm font-bold tracking-tight leading-snug line-clamp-1 transition-colors ${
          isSelected
            ? 'text-emerald-700 dark:text-emerald-300'
            : 'text-slate-900 dark:text-slate-100 group-hover:text-emerald-600'
        }`}
      >
        {category.name}
      </span>
    </button>
  );
};
