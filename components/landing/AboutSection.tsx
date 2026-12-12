const highlights = [
  "Fokus pada performa dan aksesibilitas",
  "Monitoring uptime dan health untuk produk yang kami bangun",
  "Workflow modern: Git, preview deployment, dan environment terpisah",
];

export default function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 lg:px-8">
      <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div className="scroll-reveal">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-accent">About</p>
          <h2 className="mb-4 text-3xl font-bold text-balance md:text-4xl">
            Studio kecil, fokus pada detail &amp; sistem
          </h2>
          <p className="mb-4 text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
            Revival Digital Studio berfokus pada pembuatan website, dashboard, dan aplikasi web yang tidak hanya terlihat
            modern, tetapi juga mudah dipelihara dan siap ditingkatkan di kemudian hari.
          </p>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">
            Kami mengutamakan arsitektur yang jelas, dokumentasi yang rapi, serta pengalaman kolaborasi yang enak untuk
            founder, marketer, maupun tim teknis Anda.
          </p>
        </div>

        <aside className="card scroll-reveal space-y-4 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm text-[var(--text-secondary)]">Tech stack utama</span>
            <span className="mono rounded-full bg-accent/10 px-2.5 py-1 text-xs text-accent">
              Next.js · TypeScript · PocketBase
            </span>
          </div>
          <ul className="space-y-3 border-t border-[var(--border)] pt-4 text-sm text-[var(--text-primary)]">
            {highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
