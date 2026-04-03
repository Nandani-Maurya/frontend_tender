import { LayoutGrid, LogOut, ShieldCheck, UserCircle2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';

export const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const initials = useMemo(() => {
    const first = user?.firstName?.[0] || '';
    const last = user?.lastName?.[0] || '';
    return `${first}${last}`.toUpperCase();
  }, [user]);

  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      await logout();
      navigate('/login', { replace: true });
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-sm text-cyan-300">Tender Portal</p>
            <h1 className="text-xl font-semibold text-white">Authenticated workspace</h1>
          </div>
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <LogOut size={16} />
            {isLoggingOut ? 'Signing out...' : 'Logout'}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/15 via-slate-900 to-blue-500/10 p-6 shadow-soft">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">Secure session</p>
              <h2 className="text-3xl font-semibold text-white">
                Welcome, {user?.firstName} {user?.lastName}
              </h2>
              <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
                Your authentication flow is live, your role is protected, and your page access structure is ready for admin-level expansion.
              </p>
            </div>
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-xl font-semibold text-white">
              {initials}
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
            <div className="mb-5 flex items-center gap-3">
              <UserCircle2 className="text-cyan-300" size={22} />
              <h3 className="text-lg font-semibold text-white">Account details</h3>
            </div>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-slate-400">Email</dt>
                <dd className="mt-1 text-slate-100">{user?.email}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Role</dt>
                <dd className="mt-1 inline-flex rounded-full bg-cyan-500/10 px-3 py-1 text-cyan-200">
                  {user?.role?.name}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">Status</dt>
                <dd className="mt-1 text-emerald-300">Active</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
            <div className="mb-5 flex items-center gap-3">
              <LayoutGrid className="text-cyan-300" size={22} />
              <h3 className="text-lg font-semibold text-white">Accessible screens</h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {(user?.pageAccess || []).map((page) => (
                <div key={page.pageKey} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium text-white">{page.pageName}</span>
                    <ShieldCheck size={16} className="text-emerald-300" />
                  </div>
                  <p className="mt-2 text-sm text-slate-400">Key: {page.pageKey}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
