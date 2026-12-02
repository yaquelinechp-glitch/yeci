import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { authApi } from '../../services/api';
import { useAuthStore } from '../../store/auth';
import Header from '../../components/layout/Header';
import { IconBriefcase, IconCheck, IconShield } from '../../components/icons';

const DEMO_PASSWORD = 'admin123';

const DEMO_ACCOUNTS = [
  { email: 'admin@aconso.com', labelKey: 'auth.demoAdmin', icon: IconShield },
  { email: 'l.brandt@hanseatic-hr.de', labelKey: 'auth.demoHanseatic', icon: IconBriefcase },
  { email: 'm.kessler@alpenblick-consulting.ch', labelKey: 'auth.demoAlpenblick', icon: IconBriefcase },
];

function LoginForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { setAuth, user } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState('');

  useEffect(() => {
    if (user) navigate(user.role === 'admin' ? '/admin' : '/partner', { replace: true });
  }, [user, navigate]);

  const signIn = async (loginEmail: string, loginPassword: string) => {
    setError('');
    setLoading(true);
    try {
      const res = await authApi.login(loginEmail, loginPassword);
      setAuth(res.data.user, res.data.access_token);
      navigate(res.data.user.role === 'admin' ? '/admin' : '/partner', { replace: true });
    } catch (err: any) {
      setError(err?.response?.data?.detail || t('auth.loginError'));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError(t('auth.errEmail'));
      setError(t('auth.errEmail'));
      return;
    }
    await signIn(email, password);
  };

  const handleDemoLogin = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword(DEMO_PASSWORD);
    setEmailError('');
    void signIn(demoEmail, DEMO_PASSWORD);
  };

  const handleEmailInput = (value: string) => {
    setEmail(value.replace(/[^a-zA-Z0-9@._\-+]/g, ''));
    if (emailError) setEmailError('');
  };

  const handleEmailBlur = (value: string) => {
    if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setEmailError(t('auth.errEmail'));
    }
  };

  const features = (t('auth.features', { returnObjects: true }) as string[])
    .map((f) => f.replace(/^\W+/, '').trim());

  return (
    <>
      <Header />
      <div className="gradient-hero relative min-h-dvh overflow-x-hidden flex items-center justify-center px-4 pt-16 pb-10 sm:px-6 lg:pt-20 lg:pb-14">
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-brand-green/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,0,0,0.22),transparent_62%)]" />

        <div className="relative z-10 w-full max-w-5xl">
          <div className="grid lg:grid-cols-[1.05fr_1fr] overflow-hidden rounded-3xl border border-white/30 bg-white/95 shadow-2xl shadow-aconso-900/30 backdrop-blur">

            {/* Brand panel */}
            <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-aconso-600 via-aconso-500 to-brand-green p-10 text-white">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3" />

              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">
                  <span className="w-2 h-2 rounded-full bg-accent-400" />
                  {t('landing.programTitle')}
                </span>
                <h1 className="mt-7 text-3xl xl:text-4xl font-bold leading-tight">{t('auth.welcomeBack')}</h1>
                <p className="mt-3 text-white/80 leading-relaxed">{t('auth.welcomeDesc')}</p>

                <div className="mt-9 space-y-3">
                  {features.map((f) => (
                    <div key={f} className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
                      <span className="w-7 h-7 rounded-full bg-accent-400 text-aconso-800 flex items-center justify-center shrink-0">
                        <IconCheck className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-medium text-white/90">{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-10 flex items-center gap-2 text-xs text-white/70">
                <IconShield className="w-4 h-4 text-accent-400" />
                aconso Partner Academy
              </div>
            </div>

            {/* Form panel */}
            <div className="p-6 sm:p-9 lg:p-10">
              <div className="mb-7">
                <span className="lg:hidden inline-flex items-center gap-2 rounded-full bg-aconso-50 border border-aconso-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-aconso-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-aconso-500" />
                  {t('landing.programTitle')}
                </span>
                <h2 className="text-2xl font-bold text-gray-900 mt-3 lg:mt-0">{t('auth.loginTitle')}</h2>
                <p className="text-gray-500 mt-1">{t('auth.loginSubtitle')}</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1.5">{t('auth.email')}</label>
                  <input type="text" value={email}
                    autoComplete="email"
                    onInput={(e) => handleEmailInput((e.target as HTMLInputElement).value)}
                    onBlur={(e) => handleEmailBlur(e.target.value)}
                    className={`w-full rounded-xl border-2 bg-gray-50/60 px-4 py-3 text-sm text-gray-900 transition-colors focus:outline-none focus:ring-4 ${emailError ? 'border-red-400 bg-red-50/50 focus:border-red-500 focus:ring-red-100' : 'border-gray-200 focus:border-aconso-500 focus:ring-aconso-100'}`}
                    placeholder={t('auth.emailPlaceholder')} required />
                  {emailError && <p className="text-xs text-red-500 mt-1.5">{emailError}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1.5">{t('auth.password')}</label>
                  <input type="password" value={password}
                    autoComplete="current-password"
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border-2 border-gray-200 bg-gray-50/60 px-4 py-3 text-sm text-gray-900 transition-colors focus:border-aconso-500 focus:outline-none focus:ring-4 focus:ring-aconso-100"
                    placeholder="••••••••" required />
                </div>

                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                  </div>
                )}

                <button type="submit" disabled={loading}
                  className="btn-primary w-full !py-3.5 text-base shadow-lg shadow-accent-500/25 disabled:opacity-60 disabled:cursor-not-allowed">
                  {loading ? '...' : t('auth.loginBtn')}
                </button>
              </form>

              {/* Demo accounts */}
              <div className="mt-7 pt-6 border-t border-gray-100">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400 text-center mb-3">{t('auth.demoLabel')}</p>
                <div className="flex flex-col gap-2">
                  {DEMO_ACCOUNTS.map((account) => {
                    const Icon = account.icon;
                    return (
                      <button key={account.email} type="button" disabled={loading}
                        onClick={() => handleDemoLogin(account.email)}
                        className="group flex w-full items-center gap-3 rounded-xl border border-gray-200 bg-gray-50/60 px-3.5 py-2.5 text-left transition-colors hover:border-aconso-300 hover:bg-aconso-50/60 disabled:opacity-50 disabled:cursor-not-allowed">
                        <span className="w-9 h-9 rounded-lg bg-aconso-100 text-aconso-600 flex items-center justify-center shrink-0">
                          <Icon className="w-4.5 h-4.5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold text-gray-800 truncate">{t(account.labelKey)}</span>
                          <span className="block text-xs text-gray-400 truncate">{account.email}</span>
                        </span>
                        <span className="text-aconso-500 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="text-center text-sm text-gray-500 mt-7">
                {t('auth.noAccount')} <Link to="/register" className="text-aconso-600 font-semibold hover:text-aconso-700">{t('auth.register')}</Link>
              </p>
              <p className="text-center mt-2">
                <Link to="/" className="text-sm text-gray-400 hover:text-aconso-600 transition-colors">{t('auth.backToSite')}</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function Login() {
  return <LoginForm />;
}
