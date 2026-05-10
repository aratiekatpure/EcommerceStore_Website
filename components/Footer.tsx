import Link from "next/link";

const LINKS = {
  Shop: [
    { label: "All Products", href: "/products" },
    { label: "Categories", href: "/categories" },
    { label: "Deals", href: "/deals" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  Support: [
    { label: "Help Center", href: "/help" },
    { label: "Shipping Info", href: "/shipping" },
    { label: "Returns", href: "/returns" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};

export function Footer() {
  return (
    <footer
      className="w-full mt-auto"
      style={{
        background: "#160d2e",
        borderTop: "1px solid rgba(124,58,237,0.25)",
      }}
    >
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Brand */}
        <div className="mb-10">
          <div
            className="text-2xl font-display font-extrabold gradient-text-brand mb-3"
            style={{
              color: "#9d8fc4",
            }}
          >
            ModernStore
          </div>
          <p
            className="text-sm max-w-[220px] leading-relaxed"
            style={{ color: "#9d8fc4" }}
          >
            Premium products for modern living. Quality you can feel every day.
          </p>
          {/* Social icons */}
          <div className="flex gap-3 mt-5">
            {["𝕏", "in", "ig", "yt"].map((s) => (
              <div
                key={s}
                className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold cursor-pointer transition-all hover:scale-110"
                style={{
                  background: "rgba(124,58,237,0.15)",
                  border: "1px solid rgba(124,58,237,0.3)",
                  color: "#c4b5fd",
                }}
              >
                {s}
              </div>
            ))}
          </div>
        </div>

        {/* Links grid */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-8 pb-10"
          style={{ borderBottom: "1px solid rgba(124,58,237,0.2)" }}
        >
          {Object.entries(LINKS).map(([title, links]) => (
            <div key={title}>
              <h4
                className="text-xs font-extrabold mb-4 tracking-widest uppercase"
                style={{ color: "#c4b5fd" }}
              >
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors hover:text-white"
                      style={{ color: "#9d8fc4" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: "#6b5fa0" }}>
            © 2025 ModernStore. All rights reserved.
          </p>
          <div
            className="flex items-center gap-2 text-xs"
            style={{ color: "#6b5fa0" }}
          >
            <span
              className="w-2 h-2 rounded-full inline-block"
              style={{ background: "#0d9488" }}
            />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
