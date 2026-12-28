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
    <div className="sim-dark-surface flex min-h-[75vh] items-center justify-center bg-[#1E0D1F] px-4 py-12 text-canvas-cream">
      <div className="w-full max-w-md rounded-[24px] border-2 border-monster-plum bg-[#3B1E3E] p-6 shadow-[0_6px_0_#140815] sm:p-8">
        <div className="flex items-center gap-3">
          <img
            src="/images/logo/sugar-is-monster-icon-o.svg"
            alt=""
            aria-hidden="true"
            className="h-12 w-12"
          />
          <div>
            <h1 className="font-display text-2xl font-bold text-canvas-cream">
              Masuk Mission Control
            </h1>
            <p className="text-xs font-medium text-sugar-cream/80">
              Area internal pemilik Sugar Is Monster
            </p>
          </div>
        </div>

        {supabaseEnabled && passcodeEnabled && (
          <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-plum-ink p-1">
            <button
              type="button"
              onClick={() => setMode("supabase")}
              className={`cursor-pointer rounded-lg py-2 text-xs font-bold ${
                mode === "supabase" ? "bg-mint-glow text-plum-ink" : "text-sugar-cream"
              }`}
            >
              Akun Supabase
            </button>
            <button
              type="button"
              onClick={() => setMode("passcode")}
              className={`cursor-pointer rounded-lg py-2 text-xs font-bold ${
                mode === "passcode" ? "bg-mint-glow text-plum-ink" : "text-sugar-cream"
              }`}
            >
              Kode Akses Admin
            </button>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-4 flex items-center gap-2 rounded-xl border border-wrapper-coral bg-wrapper-coral-dark px-3.5 py-2.5 text-xs font-bold text-canvas-cream"
          >
            <WarningCircle size={18} weight="bold" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {mode === "supabase" ? (
            <>
              <label className="block text-xs font-bold text-sugar-cream">
                <span>Email Admin</span>
                <input
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border-2 border-monster-plum bg-plum-ink px-3.5 py-2.5 text-sm text-canvas-cream placeholder:text-sugar-cream/40"
                  placeholder="admin@sugarismonster.my.id"
                />
              </label>
              <label className="block text-xs font-bold text-sugar-cream">
                <span>Kata Sandi</span>
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border-2 border-monster-plum bg-plum-ink px-3.5 py-2.5 text-sm text-canvas-cream"
                />
              </label>
            </>
          ) : (
            <label className="block text-xs font-bold text-sugar-cream">
              <span>Kode Akses Pemilik</span>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="mt-1.5 w-full rounded-xl border-2 border-monster-plum bg-plum-ink px-3.5 py-2.5 text-sm text-canvas-cream"
                placeholder="Masukkan DASHBOARD_ADMIN_PASSCODE"
              />
            </label>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-canvas-cream bg-mint-glow px-4 py-3 font-display text-base font-bold text-plum-ink disabled:opacity-60"
          >
            <LockKey size={20} weight="bold" aria-hidden="true" />
            <span>{loading ? "Memverifikasi…" : "Buka Mission Control"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
