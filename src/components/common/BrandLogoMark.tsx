'use client';

import React from 'react';

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
const LOGO_SRC = BASE_PATH ? `${BASE_PATH}/images/logo-icon.svg` : '/images/logo-icon.svg';

interface BrandLogoMarkProps {
  className?: string;
}

/** Shared brand logo mark using the custom Healthy Awareness tree & family SVG icon. */
export const BrandLogoMark: React.FC<BrandLogoMarkProps> = ({ className = 'w-[58px] h-[58px]' }) => {
  return (
    <img
      src={LOGO_SRC}
      width={58}
      height={58}
      alt=""
      aria-hidden="true"
      className={`object-contain shrink-0 ${className}`}
    />
  );
};
