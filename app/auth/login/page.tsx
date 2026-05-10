"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Eye, EyeOff, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));

    const stored = localStorage.getItem("ms_users");
    const users: { name: string; email: string; password: string }[] = stored
      ? JSON.parse(stored)
      : [];
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      toast.error("Invalid email or password");
      setLoading(false);
      return;
    }

    localStorage.setItem(
      "ms_user",
      JSON.stringify({ name: user.name, email: user.email })
    );
    toast.success(`Welcome back, ${user.name}! 👋`);
    setLoading(false);
    router.push("/");
    router.refresh();
  };

  return (
    <div
      className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12"
      style={{
        background:
          "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(124,58,237,0.25) 0%, transparent 70%)",
      }}
    >
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link
            href="/"
            className="text-2xl font-display font-extrabold gradient-text-brand"
          >
            ModernStore
          </Link>
          <p className="text-sm mt-2" style={{ color: "#9d8fc4" }}>
            Premium shopping, elevated.
          </p>
        </div>

        <div
          className="rounded-[22px] p-9"
          style={{
            background: "#1a0f38",
            border: "1px solid rgba(124,58,237,0.3)",
          }}
        >
          <h1
            className="font-display font-extrabold text-3xl text-center mb-1"
            style={{ color: "#f0ebff" }}
          >
            Welcome back
          </h1>
          <p className="text-sm text-center mb-8" style={{ color: "#9d8fc4" }}>
            Sign in to your account
          </p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label
                className="block text-xs font-bold uppercase tracking-widest mb-2"
                style={{ color: "#9d8fc4" }}
              >
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
                className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(124,58,237,0.25)",
                  color: "#f0ebff",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#a855f7")}
                onBlur={(e) =>
                  (e.target.style.borderColor = "rgba(124,58,237,0.25)")
                }
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: "#9d8fc4" }}
                >
                  Password
                </label>
                <Link
                  href="/auth/forgot-password"
                  className="text-xs font-semibold hover:underline"
                  style={{ color: "#a855f7" }}
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                  className="w-full rounded-xl px-4 py-3 pr-12 text-sm outline-none transition-all"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(124,58,237,0.25)",
                    color: "#f0ebff",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#a855f7")}
                  onBlur={(e) =>
                    (e.target.style.borderColor = "rgba(124,58,237,0.25)")
                  }
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: "#6b5fa0" }}
                  onClick={() => setShowPass(!showPass)}
                >
                  {showPass ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl text-white font-display font-bold text-base transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
              style={{
                background: loading
                  ? "rgba(124,58,237,0.5)"
                  : "linear-gradient(135deg,#7c3aed,#a855f7)",
                boxShadow: loading ? "none" : "0 4px 16px rgba(124,58,237,0.3)",
              }}
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {loading ? "Signing in..." : "Sign In →"}
            </button>
          </form>

          <div className="flex items-center gap-3 my-6">
            <div
              className="flex-1 h-px"
              style={{ background: "rgba(124,58,237,0.2)" }}
            />
            <span className="text-xs" style={{ color: "#6b5fa0" }}>
              or
            </span>
            <div
              className="flex-1 h-px"
              style={{ background: "rgba(124,58,237,0.2)" }}
            />
          </div>

          <p className="text-sm text-center" style={{ color: "#9d8fc4" }}>
            Don&apos;t have an account?{" "}
            <Link
              href="/auth/register"
              className="font-bold hover:underline"
              style={{ color: "#a855f7" }}
            >
              Create one free
            </Link>
          </p>
          <p className="text-center mt-4">
            <Link
              href="/"
              className="text-xs hover:underline"
              style={{ color: "#6b5fa0" }}
            >
              ← Back to Store
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
