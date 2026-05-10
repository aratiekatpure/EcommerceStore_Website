"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Package, ChevronRight, ShoppingBag } from "lucide-react";

interface UserData {
  name: string;
  email: string;
}

// Mock orders — in production replace with a real API call
const MOCK_ORDERS = [
  {
    id: "ORD-2025-001",
    date: "May 3, 2025",
    status: "Delivered",
    total: 349.98,
    items: [
      {
        name: "Wireless Headphones",
        qty: 1,
        price: 199.99,
        img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100",
      },
      {
        name: "Throw Pillow",
        qty: 2,
        price: 39.99,
        img: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=100",
      },
    ],
  },
  {
    id: "ORD-2025-002",
    date: "April 18, 2025",
    status: "Shipped",
    total: 299.99,
    items: [
      {
        name: "Smart Watch",
        qty: 1,
        price: 299.99,
        img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=100",
      },
    ],
  },
  {
    id: "ORD-2025-003",
    date: "March 29, 2025",
    status: "Processing",
    total: 149.99,
    items: [
      {
        name: "Leather Bag",
        qty: 1,
        price: 149.99,
        img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=100",
      },
    ],
  },
];

const STATUS_STYLES: Record<
  string,
  { bg: string; color: string; border: string; dot: string }
> = {
  Delivered: {
    bg: "rgba(13,148,136,0.15)",
    color: "#0d9488",
    border: "rgba(13,148,136,0.3)",
    dot: "#0d9488",
  },
  Shipped: {
    bg: "rgba(124,58,237,0.15)",
    color: "#a855f7",
    border: "rgba(124,58,237,0.3)",
    dot: "#a855f7",
  },
  Processing: {
    bg: "rgba(249,115,22,0.15)",
    color: "#f97316",
    border: "rgba(249,115,22,0.3)",
    dot: "#f97316",
  },
  Cancelled: {
    bg: "rgba(239,68,68,0.12)",
    color: "#f87171",
    border: "rgba(239,68,68,0.25)",
    dot: "#f87171",
  },
};

export default function OrdersPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("ms_user");
    if (!stored) {
      router.push("/auth/login");
      return;
    }
    setUser(JSON.parse(stored));
  }, [router]);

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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="section-badge mb-3">ORDERS</div>
            <h1
              className="font-display font-extrabold text-4xl"
              style={{ color: "#c4b5fd" }}
            >
              My Orders
            </h1>
          </div>
          <Link
            href="/account"
            className="text-sm font-semibold transition-colors hover:text-white self-start sm:self-auto"
            style={{ color: "#9d8fc4" }}
          >
            ← Back to Account
          </Link>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Total Orders", value: MOCK_ORDERS.length },
            {
              label: "Delivered",
              value: MOCK_ORDERS.filter((o) => o.status === "Delivered").length,
            },
            {
              label: "Total Spent",
              value: `$${MOCK_ORDERS.reduce((s, o) => s + o.total, 0).toFixed(
                2
              )}`,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl p-5 text-center"
              style={{
                background: "#1a0f38",
                border: "1px solid rgba(124,58,237,0.25)",
              }}
            >
              <div
                className="font-display font-extrabold text-2xl mb-1"
                style={{
                  background: "linear-gradient(135deg,#a855f7,#f97316)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.value}
              </div>
              <div
                className="text-xs font-semibold"
                style={{ color: "#9d8fc4" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Order list */}
        {MOCK_ORDERS.length === 0 ? (
          <div
            className="rounded-[22px] p-16 text-center"
            style={{
              background: "#1a0f38",
              border: "1px solid rgba(124,58,237,0.25)",
            }}
          >
            <ShoppingBag
              className="h-12 w-12 mx-auto mb-4"
              style={{ color: "#6b5fa0" }}
            />
            <h2
              className="font-display font-bold text-xl mb-2"
              style={{ color: "#f0ebff" }}
            >
              No orders yet
            </h2>
            <p className="text-sm mb-6" style={{ color: "#9d8fc4" }}>
              Start shopping and your orders will appear here.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-white text-sm font-bold"
              style={{ background: "linear-gradient(135deg,#7c3aed,#a855f7)" }}
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {MOCK_ORDERS.map((order) => {
              const style =
                STATUS_STYLES[order.status] || STATUS_STYLES.Processing;
              const isOpen = expanded === order.id;

              return (
                <div
                  key={order.id}
                  className="rounded-[22px] overflow-hidden transition-all"
                  style={{
                    background: "#1a0f38",
                    border: "1px solid rgba(124,58,237,0.25)",
                  }}
                >
                  {/* Order header row */}
                  <button
                    onClick={() => setExpanded(isOpen ? null : order.id)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="h-10 w-10 rounded-xl flex items-center justify-center"
                        style={{
                          background: "rgba(124,58,237,0.15)",
                          border: "1px solid rgba(124,58,237,0.3)",
                        }}
                      >
                        <Package
                          className="h-5 w-5"
                          style={{ color: "#a855f7" }}
                        />
                      </div>
                      <div>
                        <div
                          className="font-bold text-sm"
                          style={{ color: "#f0ebff" }}
                        >
                          {order.id}
                        </div>
                        <div
                          className="text-xs mt-0.5"
                          style={{ color: "#9d8fc4" }}
                        >
                          {order.date} · {order.items.length} item
                          {order.items.length > 1 ? "s" : ""}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {/* Status badge */}
                      <div
                        className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
                        style={{
                          background: style.bg,
                          color: style.color,
                          border: `1px solid ${style.border}`,
                        }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ background: style.dot }}
                        />
                        {order.status}
                      </div>
                      <div
                        className="font-display font-extrabold text-base"
                        style={{ color: "#f0ebff" }}
                      >
                        ${order.total.toFixed(2)}
                      </div>
                      <ChevronRight
                        className="h-4 w-4 transition-transform"
                        style={{
                          color: "#6b5fa0",
                          transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
                        }}
                      />
                    </div>
                  </button>

                  {/* Expanded items */}
                  {isOpen && (
                    <div
                      style={{ borderTop: "1px solid rgba(124,58,237,0.15)" }}
                    >
                      {order.items.map((item) => (
                        <div
                          key={item.name}
                          className="flex items-center gap-4 px-5 py-4"
                          style={{
                            borderBottom: "1px solid rgba(124,58,237,0.08)",
                          }}
                        >
                          <div
                            className="w-14 h-14 rounded-xl bg-cover bg-center flex-shrink-0"
                            style={{ backgroundImage: `url(${item.img})` }}
                          />
                          <div className="flex-1">
                            <div
                              className="text-sm font-semibold"
                              style={{ color: "#f0ebff" }}
                            >
                              {item.name}
                            </div>
                            <div
                              className="text-xs mt-0.5"
                              style={{ color: "#9d8fc4" }}
                            >
                              Qty: {item.qty}
                            </div>
                          </div>
                          <div
                            className="font-bold text-sm"
                            style={{ color: "#fb923c" }}
                          >
                            ${item.price.toFixed(2)}
                          </div>
                        </div>
                      ))}
                      {/* Order actions */}
                      <div className="flex items-center justify-between px-5 py-4">
                        <div className="text-xs" style={{ color: "#6b5fa0" }}>
                          Need help?{" "}
                          <Link
                            href="/help"
                            className="hover:underline"
                            style={{ color: "#a855f7" }}
                          >
                            Contact support
                          </Link>
                        </div>
                        {order.status === "Delivered" && (
                          <button
                            className="text-xs font-bold px-4 py-2 rounded-full transition-all hover:bg-[rgba(124,58,237,0.2)]"
                            style={{
                              color: "#c4b5fd",
                              border: "1px solid rgba(124,58,237,0.3)",
                            }}
                          >
                            Reorder
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
