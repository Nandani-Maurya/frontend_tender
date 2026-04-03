export const AuthShell = ({ title, subtitle, footer, children }) => {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
      <div className="hidden flex-col justify-between border-r border-white/10 bg-slate-950/70 px-10 py-12 text-slate-100 backdrop-blur lg:flex xl:px-16">
        <div className="space-y-6">
          <span className="inline-flex w-fit rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1 text-sm font-semibold text-cyan-200">
            Tender Portal
          </span>
          <div className="space-y-4">
            <h1 className="max-w-lg text-4xl font-semibold leading-tight text-white xl:text-5xl">
              Secure access for your tender and admin workflow.
            </h1>
            <p className="max-w-xl text-base text-slate-300 xl:text-lg">
              Production-ready authentication with role support, protected screens, and a future-proof access model.
            </p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-slate-300">Security</p>
            <p className="mt-2 text-lg font-semibold text-white">Hashed passwords and JWT sessions</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-slate-300">Scalability</p>
            <p className="mt-2 text-lg font-semibold text-white">Role and page access ready</p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center px-4 py-10 sm:px-6 lg:px-10 xl:px-14">
        <div className="w-full max-w-xl rounded-3xl border border-slate-200/10 bg-white/95 p-6 shadow-soft backdrop-blur sm:p-8">
          <div className="mb-8 space-y-2">
            <h2 className="text-3xl font-semibold text-slate-900">{title}</h2>
            <p className="text-sm text-slate-600 sm:text-base">{subtitle}</p>
          </div>
          {children}
          {footer ? <div className="mt-6 text-sm text-slate-600">{footer}</div> : null}
        </div>
      </div>
    </div>
  );
};
