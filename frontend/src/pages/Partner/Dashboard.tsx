import { useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { reportsApi, conflictsApi } from '../../services/api';
import { useAuthStore } from '../../store/auth';
import {
  IconAlert, IconBook, IconBriefcase, IconChart, IconCheck,
  IconDollar, IconPipeline, IconTarget,
} from '../../components/icons';
import type { PartnerStats, ConflictStats } from '../../types';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
}

function SectionHeader({ icon: Icon, bg, color, title }: {
  icon: ComponentType<{ className?: string }>; bg: string; color: string; title: string;
}) {
  return (
    <h2 className="font-bold text-gray-900 flex items-center gap-3 mb-5">
      <span className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center`}>
        <Icon className={`w-4 h-4 ${color}`} />
      </span>
      {title}
    </h2>
  );
}

export default function PartnerDashboard() {
  const { t } = useTranslation();
  const { user } = useAuthStore();
  const [stats, setStats] = useState<PartnerStats | null>(null);
  const [error, setError] = useState(false);
  const [conflicts, setConflicts] = useState<ConflictStats | null>(null);
  useEffect(() => {
    reportsApi.partnerStats().then((r) => setStats(r.data)).catch(() => setError(true));
    conflictsApi.stats().then((r) => setConflicts(r.data)).catch(() => { });
  }, []);

  if (error) return <div className="text-red-500">{t('common.error')}</div>;
  if (!stats) return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin w-8 h-8 border-2 border-aconso-500 border-t-transparent rounded-full"></div>
    </div>
  );

  const name = user?.first_name || user?.username || user?.contact_name || user?.company_name || 'Partner';
  const openConflicts = conflicts ? String(conflicts.open ?? 0) : '—';

  const kpis = [
    { icon: IconBriefcase, label: t('partner.activeDeals'), value: String(stats.active_deals), bg: 'bg-aconso-50', color: 'text-aconso-600', to: '/partner/pipeline' },
    { icon: IconCheck, label: t('partner.completedDeals'), value: String(stats.completed_deals), bg: 'bg-emerald-50', color: 'text-emerald-600', to: '/partner/pipeline' },
    { icon: IconDollar, label: t('partner.totalRevenue'), value: fmt(stats.total_revenue), bg: 'bg-purple-50', color: 'text-purple-600' },
    { icon: IconDollar, label: t('partner.commissionsEarned'), value: fmt(stats.commissions_earned), bg: 'bg-amber-50', color: 'text-amber-600', to: '/partner/commissions' },
    { icon: IconBook, label: t('partner.coursesEnrolled'), value: String(stats.courses_enrolled), bg: 'bg-aconso-50', color: 'text-aconso-600', to: '/partner/courses' },
    { icon: IconChart, label: t('partner.completionRate'), value: `${stats.completion_rate}%`, bg: 'bg-teal-50', color: 'text-teal-600', to: '/partner/training' },
  ];

  return (
    <div className="animate-fade-in space-y-6">

      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-aconso-500 via-brand-blue to-brand-green p-5 sm:p-8 text-white shadow-lg shadow-brand-blue/20">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3"></div>
        <div className="relative z-10">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">{t('partner.welcome')} {name}</h1>
          <p className="text-white/80 text-base sm:text-lg">{t('partner.subtitle')}</p>
          <div className="flex gap-6 mt-6 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">{stats.active_deals}</span>
              <span className="text-white/80 text-sm">{t('partner.activeDeals')}</span>
            </div>
            <div className="w-px bg-white/20"></div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">{fmt(stats.total_revenue)}</span>
              <span className="text-white/80 text-sm">{t('partner.totalRevenue')}</span>
            </div>
            <div className="w-px bg-white/20"></div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">{fmt(stats.commissions_earned)}</span>
              <span className="text-white/80 text-sm">{t('partner.commissionsEarned')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpis.map((card) => {
          const Icon = card.icon;
          const body = (
            <>
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-aconso-500 via-brand-blue to-brand-green" />
              <div className={`w-10 h-10 rounded-xl ${card.bg} ${card.color} flex items-center justify-center`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-extrabold text-gray-900 mt-3">{card.value}</div>
              <p className="text-xs font-medium text-gray-500 mt-0.5">{card.label}</p>
            </>
          );
          const cls = 'card relative overflow-hidden bg-gradient-to-br from-white via-aconso-50/60 to-brand-green/10 p-4 sm:p-5 transition-all';
          return card.to ? (
            <Link key={card.label} to={card.to} className={`${cls} hover:shadow-lg hover:-translate-y-0.5`}>{body}</Link>
          ) : (
            <div key={card.label} className={cls}>{body}</div>
          );
        })}
      </div>

      {/* Pending Commission Alert */}
      {stats.pending_commissions > 0 && (
        <div className="card p-5 border-l-4 border-amber-500 bg-amber-50">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                <IconAlert className="w-5 h-5" />
              </span>
              <div>
                <div className="font-semibold text-amber-800">{t('partner.pendingCommission')}</div>
                <div className="text-amber-700 text-2xl font-bold mt-1">{fmt(stats.pending_commissions)}</div>
              </div>
            </div>
            <Link to="/partner/commissions" className="btn-primary !py-2 !px-4 text-sm">
              {t('commissions.title')} →
            </Link>
          </div>
        </div>
      )}

      {/* Program + quick actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <SectionHeader icon={IconTarget} bg="bg-aconso-100" color="text-aconso-600" title={t('dash.program')} />
          <Link to="/partner/conflicts"
            className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50/70 p-4 hover:border-aconso-300 hover:bg-aconso-50/40 transition-colors">
            <span className="w-11 h-11 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
              <IconAlert className="w-5 h-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-sm text-gray-500">{t('dash.openConflicts')}</div>
              <div className="text-2xl font-extrabold text-gray-900">{openConflicts}</div>
            </div>
            <span className="text-aconso-600 text-sm font-semibold">→</span>
          </Link>
        </div>

        <div className="card p-6">
          <SectionHeader icon={IconBook} bg="bg-accent-100" color="text-accent-700" title={t('partner.continueLearning')} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link to="/partner/courses"
              className="group flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50/70 p-4 hover:border-aconso-300 hover:bg-aconso-50/40 transition-colors">
              <span className="w-11 h-11 rounded-xl bg-accent-100 text-accent-700 flex items-center justify-center shrink-0 group-hover:bg-accent-200 transition-colors">
                <IconBook className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <div className="font-semibold text-gray-800">{t('nav.courses')}</div>
                <div className="text-xs text-gray-500 truncate">{t('partner.continueLearning')}</div>
              </div>
            </Link>
            <Link to="/partner/pipeline"
              className="group flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50/70 p-4 hover:border-aconso-300 hover:bg-aconso-50/40 transition-colors">
              <span className="w-11 h-11 rounded-xl bg-aconso-100 text-aconso-600 flex items-center justify-center shrink-0 group-hover:bg-aconso-200 transition-colors">
                <IconPipeline className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <div className="font-semibold text-gray-800">{t('nav.pipeline')}</div>
                <div className="text-xs text-gray-500 truncate">{t('partner.activeDeals')}</div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
