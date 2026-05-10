export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="section-badge mb-4">ABOUT US</div>
      <h1
        className="font-display font-extrabold text-5xl mb-6"
        style={{ color: "#f0ebff" }}
      >
        Our Story
      </h1>
      <div
        className="text-sm leading-relaxed space-y-4"
        style={{ color: "#9d8fc4" }}
      >
        <p>
          ModernStore was founded in 2020 with a simple mission: to curate the
          world&apos;s finest products and make them accessible to everyone who
          values quality and design.
        </p>
        <p>
          We believe that the objects we surround ourselves with should be
          beautiful, functional, and built to last. Every product in our catalog
          is hand-selected by our team of experts.
        </p>
        <p>
          From cutting-edge electronics to timeless fashion pieces and home
          essentials, we bring you the best of modern design — all in one place.
        </p>
      </div>
    </div>
  );
}
