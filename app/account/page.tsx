"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, Mail, ShieldCheck, Package, LogOut, Edit2 } from "lucide-react";

interface UserData {
  name: string;
  email: string;
}

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("ms_user");
    if (!stored) {
      router.push("/auth/login");
      return;
    }
    const u = JSON.parse(stored);
    setUser(u);
    setName(u.name);
  }, [router]);

  const handleSave = () => {
    if (!user || !name.trim()) return;
    const updated = { ...user, name: name.trim() };
    localStorage.setItem("ms_user", JSON.stringify(updated));
    setUser(updated);
    setEditMode(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("ms_user");
    router.push("/");
  };

  const initials = (n: string) =>
    n
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

  if (!user) return null;

  return (
    <div
      className="min-h-[calc(100vh-4rem)] px-4 py-12"
      style={{
        background:
          "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(124,58,237,0.2) 0%, transparent 70%)",
      }}
    >
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <div className="section-badge mb-3">ACCOUNT</div>
          <h1
            className="font-display font-extrabold text-4xl"
            style={{
              color: "#c4b5fd",
            }}
          >
            My Account
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div
            className="md:col-span-1 rounded-[22px] p-6 flex flex-col items-center text-center h-fit"
            style={{
              background: "#1a0f38",
              border: "1px solid rgba(124,58,237,0.3)",
            }}
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-extrabold mb-4"
              style={{ background: "linear-gradient(135deg,#7c3aed,#f97316)" }}
            >
              {initials(user.name)}
            </div>
            <div
              className="font-display font-bold text-xl mb-1"
              style={{ color: "#f0ebff" }}
            >
              {user.name}
            </div>
            <div className="text-sm mb-6" style={{ color: "#9d8fc4" }}>
              {user.email}
            </div>
            <div className="w-full space-y-2">
              <Link
                href="/orders"
                className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold transition-all hover:bg-[rgba(124,58,237,0.2)]"
                style={{
                  color: "#c4b5fd",
                  border: "1px solid rgba(124,58,237,0.2)",
                }}
              >
                <Package className="h-4 w-4" /> My Orders
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold transition-all hover:bg-red-500/10"
                style={{
                  color: "#f87171",
                  border: "1px solid rgba(248,113,113,0.2)",
                }}
              >
                <LogOut className="h-4 w-4" /> Sign Out
              </button>
            </div>
          </div>

          {/* Profile Details */}
          <div
            className="md:col-span-2 rounded-[22px] p-6 space-y-5"
            style={{
              background: "#1a0f38",
              border: "1px solid rgba(124,58,237,0.3)",
            }}
          >
            <div className="flex items-center justify-between">
              <h2
                className="font-display font-bold text-xl"
                style={{ color: "#f0ebff" }}
              >
                Profile Details
              </h2>
              <button
                onClick={() => setEditMode(!editMode)}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all"
                style={
                  editMode
                    ? {
                        background: "rgba(249,115,22,0.15)",
                        color: "#fb923c",
                        border: "1px solid rgba(249,115,22,0.3)",
                      }
                    : {
                        background: "rgba(124,58,237,0.15)",
                        color: "#c4b5fd",
                        border: "1px solid rgba(124,58,237,0.3)",
                      }
                }
              >
                <Edit2 className="h-3 w-3" />
                {editMode ? "Cancel" : "Edit Profile"}
              </button>
            </div>

            {/* Full Name */}
            <div>
              <label
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-2"
                style={{ color: "#9d8fc4" }}
              >
                <User className="h-3.5 w-3.5" /> Full Name
              </label>
              {editMode ? (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl px-4 py-3 text-sm outline-none"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid #a855f7",
                    color: "#f0ebff",
                  }}
                />
              ) : (
                <div
                  className="w-full rounded-xl px-4 py-3 text-sm"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(124,58,237,0.15)",
                    color: "#f0ebff",
                  }}
                >
                  {user.name}
                </div>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-2"
                style={{ color: "#9d8fc4" }}
              >
                <Mail className="h-3.5 w-3.5" /> Email Address
              </label>
              <div
                className="w-full rounded-xl px-4 py-3 text-sm"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(124,58,237,0.15)",
                  color: "#9d8fc4",
                }}
              >
                {user.email}
                <span className="ml-2 text-xs" style={{ color: "#6b5fa0" }}>
                  (cannot be changed)
                </span>
              </div>
            </div>

            {/* Member Since */}
            <div>
              <label
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-2"
                style={{ color: "#9d8fc4" }}
              >
                <ShieldCheck className="h-3.5 w-3.5" /> Member Since
              </label>
              <div
                className="w-full rounded-xl px-4 py-3 text-sm"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(124,58,237,0.15)",
                  color: "#f0ebff",
                }}
              >
                {new Date().toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                })}
              </div>
            </div>

            {editMode && (
              <button
                onClick={handleSave}
                className="w-full py-3.5 rounded-xl text-white font-display font-bold text-sm transition-all hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(135deg,#7c3aed,#a855f7)",
                  boxShadow: "0 4px 16px rgba(124,58,237,0.3)",
                }}
              >
                Save Changes →
              </button>
            )}
          </div>

          {/* Quick Links */}
          <div
            className="md:col-span-3 rounded-[22px] p-6"
            style={{
              background: "#1a0f38",
              border: "1px solid rgba(124,58,237,0.3)",
            }}
          >
            <h2
              className="font-display font-bold text-lg mb-5"
              style={{ color: "#f0ebff" }}
            >
              Quick Links
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: "🛍", label: "Browse Products", href: "/products" },
                { icon: "📦", label: "My Orders", href: "/orders" },
                { icon: "🏷", label: "Deals", href: "/deals" },
                { icon: "❓", label: "Help Center", href: "/help" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex flex-col items-center gap-3 p-5 rounded-2xl text-center transition-all hover:-translate-y-1"
                  style={{
                    background: "rgba(124,58,237,0.08)",
                    border: "1px solid rgba(124,58,237,0.2)",
                  }}
                >
                  <span className="text-3xl">{item.icon}</span>
                  <span
                    className="text-xs font-semibold"
                    style={{ color: "#c4b5fd" }}
                  >
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
