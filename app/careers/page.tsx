export default function CareersPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="section-badge mb-4">CAREERS</div>
      <h1
        className="font-display font-extrabold text-5xl mb-6"
        style={{ color: "#f0ebff" }}
      >
        Join Our Team
      </h1>
      <div
        className="text-sm leading-relaxed space-y-4"
        style={{ color: "#9d8fc4" }}
      >
        <p>
          We&apos;re always looking for talented, passionate people to join the
          ModernStore family.
        </p>
        <p>
          Send your CV and a short intro to{" "}
          <a href="mailto:careers@modernstore.com" style={{ color: "#a855f7" }}>
            careers@modernstore.com
          </a>
          . We&apos;ll be in touch!
        </p>
      </div>
    </div>
  );
}
