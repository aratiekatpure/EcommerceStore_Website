"use client";

import { useCart } from "@/lib/cart";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart } = useCart();
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div
        className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 0%, rgba(124,58,237,0.2) 0%, transparent 70%)",
        }}
      >
        <div className="text-6xl mb-6">🛍</div>
        <h2
          className="font-display font-extrabold text-3xl mb-3"
          style={{
            background: "rgba(255,255,255,0.06)",
            color: "#9d8fc4",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          Your cart is empty
        </h2>
        <p className="text-sm mb-8" style={{ color: "#9d8fc4" }}>
          Add some amazing products to get started!
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-bold text-sm transition-all btn-gradient"
        >
          Browse Products <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <div className="section-badge mb-2">YOUR CART</div>
          <h1
            className="font-display font-extrabold text-4xl"
            style={{ color: "#f0ebff" }}
          >
            Shopping Cart
          </h1>
        </div>
        <button
          onClick={() => {
            clearCart();
            toast.success("Cart cleared");
          }}
          className="text-xs font-semibold transition-colors hover:text-red-400"
          style={{ color: "#6b5fa0" }}
        >
          Clear all
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 p-4 rounded-2xl"
              style={{
                background: "#1a0f38",
                border: "1px solid rgba(124,58,237,0.25)",
              }}
            >
              <div
                className="w-20 h-20 rounded-xl flex-shrink-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="flex-1 min-w-0">
                <div
                  className="font-bold text-sm mb-1"
                  style={{ color: "#f0ebff" }}
                >
                  {item.name}
                </div>
                <div
                  className="font-display font-extrabold text-base"
                  style={{ color: "#fb923c" }}
                >
                  ${item.price}
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <div
                    className="flex items-center gap-2 rounded-xl overflow-hidden"
                    style={{
                      background: "rgba(124,58,237,0.15)",
                      border: "1px solid rgba(124,58,237,0.3)",
                    }}
                  >
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 transition-colors hover:text-white"
                      style={{ color: "#9d8fc4" }}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span
                      className="text-sm font-bold w-6 text-center"
                      style={{ color: "#f0ebff" }}
                    >
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 transition-colors hover:text-white"
                      style={{ color: "#9d8fc4" }}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      removeItem(item.id);
                      toast.success(`${item.name} removed`);
                    }}
                    className="p-2 rounded-xl transition-all hover:bg-red-500/10 hover:text-red-400"
                    style={{ color: "#6b5fa0" }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <div
                  className="font-display font-extrabold text-lg"
                  style={{ color: "#f0ebff" }}
                >
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div
          className="rounded-2xl p-6 h-fit sticky top-24"
          style={{
            background: "#1a0f38",
            border: "1px solid rgba(124,58,237,0.25)",
          }}
        >
          <h2
            className="font-display font-bold text-xl mb-6"
            style={{ color: "#f0ebff" }}
          >
            Order Summary
          </h2>

          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-sm">
              <span style={{ color: "#9d8fc4" }}>Subtotal</span>
              <span style={{ color: "#f0ebff" }}>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span style={{ color: "#9d8fc4" }}>Shipping</span>
              <span style={{ color: shipping === 0 ? "#0d9488" : "#f0ebff" }}>
                {shipping === 0 ? "Free 🎉" : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            {shipping > 0 && (
              <div className="text-xs" style={{ color: "#6b5fa0" }}>
                Add ${(50 - subtotal).toFixed(2)} more for free shipping
              </div>
            )}
            <div
              className="pt-3 flex justify-between items-baseline"
              style={{ borderTop: "1px solid rgba(124,58,237,0.2)" }}
            >
              <span className="font-bold" style={{ color: "#f0ebff" }}>
                Total
              </span>
              <span className="font-display font-extrabold text-2xl gradient-text-hot">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>

          <Link
            href="/auth/login"
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-white font-display font-bold text-sm transition-all btn-gradient hover:-translate-y-0.5"
          >
            <ShoppingBag className="h-4 w-4" />
            Proceed to Checkout
          </Link>

          <Link
            href="/products"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold mt-3 transition-all hover:text-white"
            style={{ color: "#9d8fc4" }}
          >
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
