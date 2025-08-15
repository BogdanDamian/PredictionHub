import React, { useState } from "react";
import { useTranslation } from "react-i18next";

export default function PredictoHubLogin() {
  const { t, i18n } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({ user: "", pass: "" });

  function validate() {
    const e = { user: "", pass: "" };
    if (!username.trim()) e.user = t("auth.errors.userRequired");
    if (!password) e.pass = t("auth.errors.passRequired");
    setErrors(e);
    return !e.user && !e.pass;
  }

  function onSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    // TODO: aici vei apela backend-ul tău (ex: POST /api/auth/login)
    // momentan doar prevenim submitul
    // alert(`Login for ${username} (demo)`);
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-red-600 via-red-500 to-blue-700 flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <LangSwitch i18n={i18n} />
      </div>

      <div className="w-full max-w-md">
        <div className="backdrop-blur-md bg-white/90 rounded-2xl shadow-xl overflow-hidden">
          <div className="px-8 pt-8 pb-6 text-center">
            <Logo />
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
              {t("app.title")}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{t("app.subtitle")}</p>
          </div>

          <form onSubmit={onSubmit} className="px-8 pb-8 space-y-4">
            <div className="space-y-2">
              <label htmlFor="username" className="block text-sm font-medium text-slate-800">
                {t("auth.username")}
              </label>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 placeholder-slate-400 shadow-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
                placeholder={t("placeholders.username")}
                aria-invalid={!!errors.user}
                aria-describedby={errors.user ? "user-error" : undefined}
                required
              />
              {errors.user && (
                <p id="user-error" className="text-sm text-red-600">{errors.user}</p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-slate-800">
                {t("auth.password")}
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 pr-12 text-slate-900 placeholder-slate-400 shadow-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
                  placeholder={t("placeholders.password")}
                  aria-invalid={!!errors.pass}
                  aria-describedby={errors.pass ? "pass-error" : undefined}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 px-3 flex items-center text-slate-500 hover:text-slate-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
              {errors.pass && (
                <p id="pass-error" className="text-sm text-red-600">{errors.pass}</p>
              )}
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-200"
                />
                {t("auth.remember")}
              </label>
              <a href="#" className="text-sm font-medium text-blue-700 hover:underline">
                {t("auth.forgot")}
              </a>
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-blue-700 px-4 py-2.5 font-semibold text-white shadow-md transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-300"
            >
              {t("auth.login")}
            </button>

            <div className="pt-2 text-center text-sm text-slate-600">
              {t("auth.noAccount")}{" "}
              <a href="#" className="font-medium text-blue-700 hover:underline">
                {t("auth.create")}
              </a>
            </div>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-white/80">
          © {new Date().getFullYear()} {t("app.title")}. {t("app.copyright")}
        </p>
      </div>
    </div>
  );
}

function Logo() {
  // logo simplu P — poți înlocui cu /logo.svg în public
  return (
    <div className="mx-auto inline-flex items-center justify-center rounded-2xl p-2 bg-white shadow-sm">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" className="h-14 w-14" role="img" aria-label="PredictoHub logo">
        <defs>
          <linearGradient id="phGrad" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
        </defs>
        <rect x="8" y="8" width="112" height="112" rx="24" fill="url(#phGrad)" />
        <path d="M44 88V40h26c12 0 20 7 20 16s-8 16-20 16H60v16H44zm16-32h10c6 0 10-3 10-8s-4-8-10-8H60v16z" fill="#fff"/>
      </svg>
    </div>
  );
}

function EyeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
function EyeOffIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M3 3l18 18" />
      <path d="M10.584 10.59a2 2 0 102.827 2.828" />
      <path d="M9.88 4.59A9.77 9.77 0 0112 4c5.523 0 10 4.477 10 10 0 1.1-.177 2.158-.504 3.148M6.153 6.153C4.175 7.62 2.743 9.657 2 12c1.5 4.5 6 8 10 8 1.662 0 3.245-.37 4.667-1.033" />
    </svg>
  );
}

function LangSwitch({ i18n }) {
  const current = i18n.resolvedLanguage || i18n.language;
  const isRO = current.startsWith("ro");

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-xl shadow p-1 flex items-center gap-1">
      <button
        type="button"
        onClick={() => i18n.changeLanguage("ro")}
        className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
          isRO
            ? "bg-red-600 text-white"
            : "text-slate-700 hover:bg-slate-100"
        }`}
      >
        RO
      </button>
      <button
        type="button"
        onClick={() => i18n.changeLanguage("en")}
        className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
          !isRO
            ? "bg-blue-700 text-white"
            : "text-slate-700 hover:bg-slate-100"
        }`}
      >
        EN
      </button>
    </div>
  );
}

