import { revealDelay } from "@/lib/motion";

export default function HeroSection() {
  return (
    <section className="flex min-h-[90svh] items-center justify-center px-6 py-20">
      <div className="max-w-4xl text-center">
        <span
          className="reveal mb-8 inline-block rounded-full border border-[var(--accent-border)] bg-[var(--accent-dim)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent"
          style={revealDelay(0)}
        >
          Web Development Studio
        </span>

        <h1
          className="reveal mb-8 text-5xl font-extrabold leading-[1.05] tracking-tight text-balance md:text-7xl lg:text-8xl"
          style={revealDelay(120)}
        >
          Where Ideas Come
          <br />
          <span className="shimmer-text">Back to Life.</span>
        </h1>

        <p
          className="reveal mx-auto mb-12 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] md:text-xl"
          style={revealDelay(240)}
        >
          Revival Digital Studio membantu bisnis dan creator mengubah ide dan sistem lama menjadi produk digital yang
          modern, cepat, dan siap skala.
        </p>

        <div className="reveal flex flex-col justify-center gap-4 sm:flex-row" style={revealDelay(360)}>
          <a
            href="#contact"
            className="glow-accent rounded-xl bg-accent px-10 py-4 text-center font-bold text-black transition-transform hover:-translate-y-0.5"
          >
            Mulai Proyekmu
          </a>
          <a
            href="#projects"
            className="rounded-xl border border-[var(--border)] bg-white/5 px-10 py-4 text-center font-bold transition-all hover:bg-white/10"
          >
            Lihat Project
          </a>
        </div>
      </div>
    </section>
  );
}
