import React, { useState } from 'react';
import { useTranslations } from '../utils/translations';

const screenshots = [
  { id: 'overview', src: '/images/seo/gsc-overview.webp', width: 1440, height: 1000 },
  { id: 'performance', src: '/images/seo/gsc-performance.webp', width: 1440, height: 1000 },
  { id: 'queries', src: '/images/seo/gsc-queries.webp', width: 1440, height: 1000 },
  { id: 'pages', src: '/images/seo/gsc-pages.webp', width: 1440, height: 1000 },
  { id: 'enhancements', src: '/images/seo/gsc-enhancements.webp', width: 1440, height: 1000 },
];

const capabilityKeys = ['technical', 'content', 'structured', 'analytics', 'ai'];

const capabilityIcons = {
  technical: (
    <path d="M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4Zm5.2 0 4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4Z" />
  ),
  content: (
    <path d="M4 4h16v2H4V4Zm0 4h16v2H4V8Zm0 4h10v2H4v-2Zm0 4h10v2H4v-2Zm12-1.5 4 2.5-4 2.5v-5Z" />
  ),
  structured: (
    <path d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Zm-7-7v3h3V6H6Zm9 0v3h3V6h-3ZM6 15v3h3v-3H6Zm9 0v3h3v-3h-3Z" />
  ),
  analytics: (
    <path d="M4 19h16v2H4v-2Zm2-4h3V9H6v6Zm5 0h3V5h-3v10Zm5 0h3v-8h-3v8Z" />
  ),
  ai: (
    <path d="M12 2 9.7 8.3 3 11l6.7 2.7L12 20l2.3-6.3L21 11l-6.7-2.7L12 2Zm0 5.1 1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1 1-2.6Zm7.5 11.4-1.1-.4-1.1.4.4 1.1-.4 1.1 1.1-.4 1.1.4-.4-1.1.4-1.1Zm-15 0-1.1-.4-1.1.4.4 1.1-.4 1.1 1.1-.4 1.1.4-.4-1.1.4-1.1Z" />
  ),
};

function SeoExpertise() {
  const t = useTranslations();
  const [activeShot, setActiveShot] = useState(null);

  const activeData = screenshots.find((shot) => shot.id === activeShot);

  return (
    <section id="seo" className="seo-section relative w-full overflow-hidden py-16 sm:py-20 md:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="relative w-full md:w-11/12 lg:w-5/6 mx-auto px-4 sm:px-6 md:px-0">
        <div data-aos="fade-up" className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
            {t('seo.badge')}
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#d7d7d7] to-[#8a8a8a] sm:text-4xl md:text-5xl">
            {t('seo.title')}
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-sm font-light leading-relaxed text-gray-300 sm:text-base md:text-lg">
            {t('seo.description')}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" data-aos="fade-up">
          {[
            ['clicks', 'text-sky-300', 'from-sky-500/15'],
            ['impressions', 'text-violet-300', 'from-violet-500/15'],
            ['ctr', 'text-emerald-300', 'from-emerald-500/15'],
            ['pages', 'text-amber-300', 'from-amber-500/15'],
          ].map(([key, color, gradient]) => (
            <div
              key={key}
              className={`rounded-2xl border border-white/10 bg-gradient-to-br ${gradient} to-transparent p-4 sm:p-5 backdrop-blur-sm`}
            >
              <p className={`text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl ${color}`}>
                {t(`seo.metrics.${key}_value`)}
              </p>
              <p className="mt-1 text-xs font-medium text-gray-400 sm:text-sm">
                {t(`seo.metrics.${key}_label`)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-5" data-aos="fade-up">
          <div className="lg:col-span-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
            <h3 className="text-lg font-bold text-white sm:text-xl">{t('seo.capabilities_title')}</h3>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {capabilityKeys.map((key) => (
                <div key={key} className="flex gap-3 rounded-xl border border-white/5 bg-black/20 p-3.5">
                  <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                      {capabilityIcons[key]}
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-100">{t(`seo.capabilities.${key}_title`)}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-gray-400">{t(`seo.capabilities.${key}_description`)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/15 via-black/30 to-emerald-500/10 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full border border-indigo-400/30 bg-indigo-400/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-indigo-200">
                {t('seo.ai_badge')}
              </span>
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-indigo-300" aria-hidden="true">
                {capabilityIcons.ai}
              </svg>
            </div>
            <div className="mt-4 overflow-hidden rounded-xl border border-white/10 shadow-lg">
              <img
                src="/images/seo/ai-images.webp"
                alt={t('seo.ai_alt')}
                width="1120"
                height="700"
                loading="lazy"
                decoding="async"
                className="h-40 w-full object-cover sm:h-44"
              />
            </div>
            <h3 className="mt-4 text-lg font-bold text-white">{t('seo.ai_title')}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-300">{t('seo.ai_description')}</p>
            <a
              href="/projects/menustudio-ai"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-200 transition-colors hover:text-white"
            >
              {t('seo.ai_cta')}
              <span aria-hidden="true">-&gt;</span>
            </a>
          </div>
        </div>

        <div className="mt-14" data-aos="fade-up">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-2xl font-extrabold text-white sm:text-3xl">{t('seo.proof_title')}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-400 sm:text-base">
                {t('seo.proof_description')}
              </p>
            </div>
            <a
              href="https://alqueriavillacarmen.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-emerald-400/40 hover:bg-emerald-400/10 sm:text-sm"
            >
              alqueriavillacarmen.com
              <span aria-hidden="true">-&gt;</span>
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {screenshots.map((shot) => (
              <button
                key={shot.id}
                type="button"
                onClick={() => setActiveShot(shot.id)}
                className={`group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] text-left shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/30 hover:shadow-2xl ${
                  shot.id === 'overview' ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
                aria-label={`${t(`seo.gallery.${shot.id}.title`)} - ${t('seo.view_larger')}`}
              >
                <div className="overflow-hidden bg-slate-100">
                  <img
                    src={shot.src}
                    alt={t(`seo.gallery.${shot.id}.alt`)}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-bold text-white sm:text-base">{t(`seo.gallery.${shot.id}.title`)}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-gray-400 sm:text-sm">
                    {t(`seo.gallery.${shot.id}.caption`)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {activeData && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={t(`seo.gallery.${activeData.id}.title`)}
          onClick={() => setActiveShot(null)}
        >
          <div className="relative max-h-[92vh] w-full max-w-6xl" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              onClick={() => setActiveShot(null)}
              className="absolute -top-11 right-0 rounded-full border border-white/20 bg-black/70 px-3 py-1.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              {t('seo.close')}
            </button>
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-100 shadow-2xl">
              <img
                src={activeData.src}
                alt={t(`seo.gallery.${activeData.id}.alt`)}
                width={activeData.width}
                height={activeData.height}
                className="max-h-[78vh] w-full object-contain"
              />
            </div>
            <div className="mt-3 rounded-xl border border-white/10 bg-black/60 px-4 py-3">
              <p className="text-sm font-semibold text-white">{t(`seo.gallery.${activeData.id}.title`)}</p>
              <p className="mt-0.5 text-xs text-gray-400 sm:text-sm">{t(`seo.gallery.${activeData.id}.caption`)}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default SeoExpertise;
