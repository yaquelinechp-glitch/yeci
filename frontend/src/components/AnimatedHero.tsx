import type { ComponentType } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { IconBook, IconBriefcase, IconChart, IconCheck, IconTarget } from './icons';

const FEATURE_ICONS: ComponentType<{ className?: string }>[] = [IconBriefcase, IconBook, IconChart];

export default function AnimatedHero() {
  const { t } = useTranslation();
  const benefits = t('landing.benefits', { returnObjects: true }) as { title: string; desc: string }[];
  const steps = t('landing.steps', { returnObjects: true }) as string[];

  return (
    <section id="program" className="gradient-hero relative overflow-hidden scroll-mt-16">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyem0wLTRWMjhIMjR2Mmgxem0tMS0yNXYySDIzdi0yaDJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,0,0,0.28),transparent_62%)]" />
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-brand-green/20 blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-14 lg:pt-24 lg:pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Copy */}
          <div className="text-center lg:text-left animate-fade-in">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">
              <span className="w-2 h-2 rounded-full bg-accent-400" />
              {t('landing.programTitle')}
            </span>

            <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.05]">
              {t('landing.title')} <span className="text-accent-400">{t('landing.titleHighlight')}</span>
            </h1>

            <p className="mt-5 text-lg md:text-xl text-white/80 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {t('landing.subtitle')}
            </p>

            <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
              <Link
                to="/login"
                className="btn-primary !bg-accent-500 !text-aconso-800 text-base !px-7 !py-3 shadow-lg shadow-accent-500/30"
              >
                {t('landing.cta')}
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-[11px] border-2 border-white/30 px-7 py-3 text-base font-semibold text-white hover:bg-white/10 transition-colors"
              >
                {t('landing.ctaSecondary')}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 justify-center lg:justify-start text-sm text-white/75">
              {benefits.map((b) => (
                <span key={b.title} className="inline-flex items-center gap-2">
                  <IconCheck className="w-4 h-4 text-accent-400" />
                  {b.title}
                </span>
              ))}
            </div>
          </div>

          {/* Portal preview */}
          <div className="animate-rise-in" style={{ animationDelay: '0.15s' }}>
            <div className="rounded-3xl bg-white/95 shadow-2xl shadow-aconso-900/25 border border-white/60 overflow-hidden backdrop-blur">
              <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-100 bg-gray-50/80">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 text-xs font-semibold text-gray-500">{t('landing.programTitle')}</span>
                <span className="ml-auto badge bg-emerald-100 text-emerald-700">Live</span>
              </div>

              <div className="p-5 sm:p-6 space-y-3">
                {benefits.map((b, i) => {
                  const Icon = FEATURE_ICONS[i % FEATURE_ICONS.length];
                  return (
                    <div key={b.title} className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-gray-50/60 p-4">
                      <span className="w-10 h-10 rounded-xl bg-aconso-100 text-aconso-600 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-semibold text-gray-900 text-sm">{b.title}</div>
                        <div className="text-xs text-gray-500 mt-0.5 leading-relaxed">{b.desc}</div>
                      </div>
                    </div>
                  );
                })}

                <div className="pt-2">
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
                    <span className="inline-flex items-center gap-1.5">
                      <IconTarget className="w-3.5 h-3.5 text-aconso-500" />
                      {steps[0]}
                    </span>
                    <span className="font-semibold text-aconso-600">100%</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-aconso-500 via-brand-blue to-brand-green" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Program steps — static, no carousel */}
        <div id="features" className="mt-14 lg:mt-20 scroll-mt-20">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {steps.map((step, i) => (
              <div key={step} className="rounded-2xl border border-white/15 bg-white/10 px-3 py-3 text-center backdrop-blur-sm">
                <div className="mx-auto mb-2 w-7 h-7 rounded-full bg-accent-400 text-aconso-800 text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </div>
                <div className="text-xs font-semibold text-white leading-snug">{step}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
