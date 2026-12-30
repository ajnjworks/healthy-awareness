'use client';

import React, { Suspense, useEffect, useRef } from 'react';
import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';

const DEFAULT_PRODUCTION_GA_ID = 'G-36263MW1WM';
const RAW_GA_ID = (
  process.env.NEXT_PUBLIC_GA_ID ||
  (process.env.NODE_ENV === 'production' ? DEFAULT_PRODUCTION_GA_ID : '')
).trim();
const GA_ID = /^G-[A-Z0-9]+$/i.test(RAW_GA_ID) ? RAW_GA_ID : '';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function PageViewTracker({ measurementId }: { measurementId: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchString = searchParams?.toString() || '';
  const lastUrlRef = useRef<string>('');

  useEffect(() => {
    if (typeof window === 'undefined' || !pathname) return;
    const pagePath = searchString ? `${pathname}?${searchString}` : pathname;
    if (lastUrlRef.current === pagePath) return;
    lastUrlRef.current = pagePath;

    window.dataLayer = window.dataLayer || [];
    const send =
      typeof window.gtag === 'function'
        ? window.gtag
        : (...args: unknown[]) => {
            window.dataLayer?.push(args);
          };

    send('event', 'page_view', {
      page_path: pagePath,
      page_location: window.location.href,
      page_title: document.title,
      send_to: measurementId,
    });
  }, [pathname, searchString, measurementId]);

  return null;
}

export const GoogleAnalytics: React.FC = () => {
  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_ID}', { send_page_view: false });
        `}
      </Script>
      <Suspense fallback={null}>
        <PageViewTracker measurementId={GA_ID} />
      </Suspense>
    </>
  );
};
