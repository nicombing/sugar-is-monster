"use client";

import { useState } from "react";
import { LockKey, WarningCircle } from "@phosphor-icons/react";

interface LoginClientProps {
  supabaseEnabled: boolean;
  passcodeEnabled: boolean;
}

export function LoginClient({ supabaseEnabled, passcodeEnabled }: LoginClientProps) {
  const [mode, setMode] = useState<"supabase" | "passcode">(
    supabaseEnabled ? "supabase" : "passcode"
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/dashboard/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          mode === "supabase"
            ? { mode: "supabase", email, password }
            : { mode: "passcode", passcode }
        ),
      });
      const body = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(body.error || "Gagal masuk ke Mission Control.");
        return;
      }
      window.location.href = "/dashboard";
    } catch {
      setError("Koneksi gagal. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-[#FAF8F6] px-4 py-12 text-[#2D182E]">
      <div className="w-full max-w-md rounded-2xl border border-[#E6DFE5] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3">
          <img
            src="/images/logo/sugar-is-monster-icon-o.svg"
            alt=""
            aria-hidden="true"
            className="h-11 w-11"
          />
          <div>
            <h1 className="font-display text-2xl font-bold text-[#2D182E]">
              Masuk Mission Control
            </h1>
            <p className="text-xs text-[#6A5A6C]">
              Area internal pemilik Sugar Is Monster
            </p>
          </div>
        </div>

        {supabaseEnabled && passcodeEnabled && (
          <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-xl bg-[#FAF8F6] p-1 border border-[#E6DFE5]">
            <button
              type="button"
              onClick={() => setMode("supabase")}
              className={`cursor-pointer rounded-lg py-2 text-xs font-semibold ${
                mode === "supabase" ? "bg-[#311832] text-white" : "text-[#5B4C5D]"
              }`}
            >
              Akun Supabase
            </button>
            <button
              type="button"
              onClick={() => setMode("passcode")}
              className={`cursor-pointer rounded-lg py-2 text-xs font-semibold ${
                mode === "passcode" ? "bg-[#311832] text-white" : "text-[#5B4C5D]"
              }`}
            >
              Kode Akses Admin
            </button>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-800"
          >
            <WarningCircle size={17} weight="bold" aria-hidden="true" className="text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {mode === "supabase" ? (
            <>
              <label className="block text-xs font-semibold text-[#4A3B4C]">
                <span>Email Admin</span>
                <input
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#DDD4DC] bg-[#FAF8F6] px-3.5 py-2.5 text-sm text-[#2D182E] placeholder:text-[#9A8B9C]"
                  placeholder="admin@sugarismonster.my.id"
                />
              </label>
              <label className="block text-xs font-semibold text-[#4A3B4C]">
                <span>Kata Sandi</span>
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#DDD4DC] bg-[#FAF8F6] px-3.5 py-2.5 text-sm text-[#2D182E]"
                />
              </label>
            </>
          ) : (
            <label className="block text-xs font-semibold text-[#4A3B4C]">
              <span>Kode Akses Pemilik</span>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#DDD4DC] bg-[#FAF8F6] px-3.5 py-2.5 text-sm text-[#2D182E]"
                placeholder="Masukkan DASHBOARD_ADMIN_PASSCODE"
              />
            </label>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#311832] px-4 py-3 font-display text-base font-bold text-white hover:bg-[#4B264D] disabled:opacity-60"
          >
            <LockKey size={19} weight="bold" aria-hidden="true" />
            <span>{loading ? "Memverifikasi…" : "Buka Mission Control"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
