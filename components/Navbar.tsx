"use client";

import Link from "next/link";
import { ShoppingCart, Menu, LogOut, User, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Deals", href: "/deals" },
];

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<{ name: string; email: string } | null>(
    null
  );
  const { items } = useCart();
  const cartCount = items.reduce(
    (s: any, i: { quantity: any }) => s + i.quantity,
    0
  );

  useEffect(() => {
    const stored = localStorage.getItem("ms_user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("ms_user");
    setUser(null);
    router.push("/");
  };

  const initials = (name: string) =>
    name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        background: "rgba(15,10,30,0.92)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(124,58,237,0.25)",
      }}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Left */}
        <div className="flex items-center gap-6">
          {/* Mobile hamburger */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-[#9d8fc4] hover:text-white hover:bg-white/5"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-72 border-r border-[rgba(124,58,237,0.25)] bg-[#160d2e]"
            >
              <div className="mt-6 mb-8">
                <span className="text-xl font-display font-bold gradient-text-brand">
                  ModernStore
                </span>
              </div>
              <nav className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "rounded-xl px-4 py-3 text-sm font-medium transition-all",
                      pathname === link.href
                        ? "bg-[rgba(124,58,237,0.2)] text-[#c4b5fd]"
                        : "text-[#9d8fc4] hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              {!user && (
                <div className="mt-8 flex flex-col gap-3">
                  <Link
                    href="/auth/login"
                    className="text-center py-2.5 px-4 rounded-xl border border-[rgba(124,58,237,0.4)] text-[#c4b5fd] text-sm font-semibold hover:bg-[rgba(124,58,237,0.15)] transition-all"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/auth/register"
                    className="text-center py-2.5 px-4 rounded-xl btn-gradient text-sm font-semibold transition-all"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-display font-extrabold gradient-text-brand text-white"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #a855f7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            ModernStore
          </Link>
          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all",
                  pathname === link.href
                    ? "bg-[rgba(124,58,237,0.2)] text-[#c4b5fd]"
                    : "text-[#9d8fc4] hover:text-white hover:bg-white/5"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className="h-9 w-9 rounded-full flex items-center justify-center text-white text-xs font-extrabold border-2 transition-all hover:scale-105"
                  style={{
                    background: "linear-gradient(135deg,#7c3aed,#f97316)",
                    borderColor: "rgba(168,85,247,0.4)",
                  }}
                >
                  {initials(user.name)}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-52 rounded-xl border border-[rgba(124,58,237,0.25)] bg-[#1a0f38] text-[#f0ebff]"
              >
                <DropdownMenuLabel className="text-xs text-[#9d8fc4] font-normal">
                  {user.email}
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-[rgba(124,58,237,0.2)]" />
                <DropdownMenuItem
                  asChild
                  className="cursor-pointer focus:bg-[rgba(124,58,237,0.15)] focus:text-[#c4b5fd]"
                >
                  <Link href="/account" className="flex items-center gap-2">
                    <User className="h-4 w-4" /> My Account
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  asChild
                  className="cursor-pointer focus:bg-[rgba(124,58,237,0.15)] focus:text-[#c4b5fd]"
                >
                  <Link href="/orders" className="flex items-center gap-2">
                    <Package className="h-4 w-4" /> My Orders
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-[rgba(124,58,237,0.2)]" />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="cursor-pointer text-red-400 focus:bg-red-500/10 focus:text-red-400 flex items-center gap-2"
                >
                  <LogOut className="h-4 w-4" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                href="/auth/login"
                className="px-4 py-2 rounded-full text-sm font-semibold text-[#c4b5fd] border border-[rgba(124,58,237,0.3)] hover:bg-[rgba(124,58,237,0.15)] transition-all"
              >
                Sign In
              </Link>
              <Link
                href="/auth/register"
                className="px-4 py-2 rounded-full text-sm font-semibold text-white btn-gradient transition-all"
              >
                Get Started
              </Link>
            </div>
          )}

          {/* Cart */}
          <Link
            href="/cart"
            className="relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all"
            style={{
              background: "rgba(249,115,22,0.12)",
              color: "#fb923c",
              border: "1px solid rgba(249,115,22,0.3)",
            }}
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span
                className="absolute -top-2 -right-2 h-5 w-5 rounded-full flex items-center justify-center text-white text-[10px] font-extrabold"
                style={{
                  background: "linear-gradient(135deg,#f97316,#ec4899)",
                }}
              >
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
