"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LogIn, Loader2 } from "lucide-react";
import PocketBase from "pocketbase";

const pbBaseUrl =
  process.env.NEXT_PUBLIC_POCKETBASE_URL ||
  process.env.NEXT_PUBLIC_PB_URL ||
  "http://127.0.0.1:8090";
const pb = new PocketBase(pbBaseUrl);

const inputClass =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 text-sm outline-none transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--accent-border)] focus-visible:ring-2 focus-visible:ring-accent/40";

export default function LoginPage() {
  const router = useRouter();
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    setError("");
    try {
      await pb.collection("users").authWithPassword(email, password);
      router.push("/dashboard/kanban");
    } catch (err) {
      setError("Gagal login. Periksa email/password dan role user di PocketBase.");
      console.error("PocketBase auth error", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid-bg flex min-h-screen items-center justify-center px-4 py-12">
      <div className="animate-rise w-full max-w-sm">
        <div className="mb-8 flex items-center justify-center gap-2.5">
          <div className="glow-accent flex h-9 w-9 items-center justify-center rounded-xl bg-accent">
            <span className="text-lg font-bold text-black">R</span>
          </div>
          <span className="text-2xl font-bold tracking-tight">
            Revival<span className="text-accent">HQ</span>
          </span>
        </div>

        <div className="card p-8">
          <h1 className="mb-1 text-xl font-bold">Sign in</h1>
          <p className="mb-4 text-sm text-[var(--text-muted)]">Access your team dashboard</p>
          {error && (
            <p role="alert" className="mb-3 text-xs text-[var(--red)]">
              {error}
            </p>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@revival-digital.com"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPass ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`${inputClass} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                >
                  {showPass ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="glow-accent mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 font-bold text-black transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {loading ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <LogIn size={16} aria-hidden="true" />}
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>

        <p className="mt-5 text-center text-xs text-[var(--text-muted)]">Revival Digital Studio — Team Dashboard</p>
      </div>
    </main>
  );
}
