"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Eye, EyeOff, Loader2, Check } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const strength =
    password.length === 0
      ? 0
      : password.length < 6
      ? 1
      : password.length < 10
      ? 2
      : 3;
  const strengthLabel = ["", "Weak", "Good", "Strong"][strength];
  const strengthColor = ["", "#ef4444", "#f97316", "#0d9488"][strength];

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error("Please fill in all fields");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));

    const stored = localStorage.getItem("ms_users");
    const users: { name: string; email: string; password: string }[] = stored
      ? JSON.parse(stored)
      : [];

    if (users.find((u) => u.email === email)) {
      toast.error("An account with this email already exists");
      setLoading(false);
      return;
    }

    localStorage.setItem(
      "ms_users",
      JSON.stringify([...users, { name, email, password }])
    );
    localStorage.setItem("ms_user", JSON.stringify({ name, email }));
    toast.success(`Welcome to ModernStore, ${name}! 🎉`);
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
        <div className="text-center mb-8">
          <Link
            href="/"
            className="text-2xl font-display font-extrabold gradient-text-brand"
          >
            ModernStore
          </Link>
          <p className="text-sm mt-2" style={{ color: "#9d8fc4" }}>
            Join thousands of happy shoppers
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
            Create account
          </h1>
          <p className="text-sm text-center mb-8" style={{ color: "#9d8fc4" }}>
            Free forever. No credit card required.
          </p>

          <form onSubmit={handleRegister} className="space-y-5">
            {[
              {
                label: "Full Name",
                type: "text",
                val: name,
                set: setName,
                ph: "Your Name",
                ac: "name",
              },
              {
                label: "Email Address",
                type: "email",
                val: email,
                set: setEmail,
                ph: "you@example.com",
                ac: "email",
              },
            ].map(({ label, type, val, set, ph, ac }) => (
              <div key={label}>
                <label
                  className="block text-xs font-bold uppercase tracking-widest mb-2"
                  style={{ color: "#9d8fc4" }}
                >
                  {label}
                </label>
                <input
                  type={type}
                  placeholder={ph}
                  value={val}
                  onChange={(e) => set(e.target.value)}
                  autoComplete={ac}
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
            ))}

            <div>
              <label
                className="block text-xs font-bold uppercase tracking-widest mb-2"
                style={{ color: "#9d8fc4" }}
              >
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Min. 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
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
                  className="absolute right-3 top-1/2 -translate-y-1/2"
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
              {/* Strength bar */}
              {password.length > 0 && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 flex gap-1">
                    {[1, 2, 3].map((s) => (
                      <div
                        key={s}
                        className="h-1.5 flex-1 rounded-full transition-all"
                        style={{
                          background:
                            s <= strength
                              ? strengthColor
                              : "rgba(255,255,255,0.1)",
                        }}
                      />
                    ))}
                  </div>
                  <span
                    className="text-xs font-semibold"
                    style={{ color: strengthColor }}
                  >
                    {strengthLabel}
                  </span>
                </div>
              )}
            </div>

            {/* Benefits */}
            <div
              className="rounded-xl p-4 space-y-2"
              style={{
                background: "rgba(124,58,237,0.08)",
                border: "1px solid rgba(124,58,237,0.2)",
              }}
            >
              {[
                "Free shipping on your first order",
                "Exclusive member-only deals",
                "Early access to new arrivals",
              ].map((b) => (
                <div
                  key={b}
                  className="flex items-center gap-2 text-xs"
                  style={{ color: "#c4b5fd" }}
                >
                  <Check
                    className="h-3.5 w-3.5 flex-shrink-0"
                    style={{ color: "#a855f7" }}
                  />
                  {b}
                </div>
              ))}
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
              {loading ? "Creating account..." : "Create Account →"}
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
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="font-bold hover:underline"
              style={{ color: "#a855f7" }}
            >
              Sign in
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
