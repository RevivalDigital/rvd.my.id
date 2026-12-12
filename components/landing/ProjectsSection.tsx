const smallProjects = [
  {
    name: "KostHub —",
    tag: "Property Management System",
    description:
      "Platform manajemen kost berbasis web yang mendigitalisasi operasional rumah kost, mulai dari manajemen hunian, penyewa, hingga laporan keuangan otomatis dalam satu dashboard.",
    focus: "Fokus: pemilik kost yang ingin mendapat visibilitas real-time atas okupansi dan arus kas.",
    href: "https://kost-hub.vercel.app",
    cta: "Visit KostHub",
    image: "/images/kosthub-dashboard.png",
    alt: "Tampilan dashboard KostHub untuk manajemen rumah kost",
  },
  {
    name: "Fidelweiss Capital —",
    tag: "Institutional DeFi · Portfolio Management",
    description:
      "Platform manajemen portofolio aset digital untuk investor institusional, berfokus pada strategi yield farming otomatis dan manajemen risiko yang transparan.",
    focus: "Fokus: investor institusional yang mencari akses aman dan terukur ke ekosistem DeFi.",
    href: "https://fidelweiss.app",
    cta: "Visit Fidelweiss",
    image: "/images/fidelweiss-capital.png",
    alt: "Tampilan landing page Fidelweiss Capital",
  },
];

const tradeLogHighlights = ["Dibangun dengan Next.js & Turbopack", "Backend realtime menggunakan PocketBase"];

function CheckIcon() {
  return (
    <svg className="h-5 w-5 shrink-0 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto max-w-7xl scroll-mt-24 space-y-10 px-6 py-24 lg:px-8">
      <div className="scroll-reveal flex flex-col items-center gap-12 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-8 md:flex-row md:p-12">
        <div className="flex-1">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-accent">Featured Project</p>
          <h2 className="mb-6 text-3xl font-bold text-balance md:text-4xl">
            TradeLog —
            <br />
            Pro Trading Journal
          </h2>
          <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
            Platform jurnal trading yang membantu trader mencatat setiap trade, menganalisis performa, dan menjaga
            konsistensi dengan tampilan dashboard yang bersih dan terukur.
          </p>
          <ul className="mb-8 space-y-3 text-sm text-[var(--text-primary)]">
            {tradeLogHighlights.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <CheckIcon />
                {item}
              </li>
            ))}
          </ul>
          <a
            href="https://tradelog.my.id"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-black transition-opacity hover:opacity-90"
          >
            Visit TradeLog
          </a>
        </div>
        <div className="w-full flex-1">
          <div className="overflow-hidden rounded-xl border border-[var(--border)] shadow-2xl">
            <img
              src="/images/tradelog-dashboard.png"
              alt="Tampilan dashboard TradeLog dengan statistik trading dan fitur jurnal"
              className="w-full grayscale transition-all duration-700 hover:grayscale-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {smallProjects.map((project) => (
          <article key={project.name} className="card card-hover scroll-reveal flex flex-col gap-6 p-6 md:flex-row">
            <div className="flex-1">
              <h3 className="mb-1 text-lg font-semibold">{project.name}</h3>
              <p className="mb-3 text-xs uppercase tracking-[0.18em] text-accent">{project.tag}</p>
              <p className="mb-3 text-sm leading-relaxed text-[var(--text-primary)]">{project.description}</p>
              <p className="text-xs text-[var(--text-muted)]">{project.focus}</p>
              <div className="mt-4">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-white/5 px-4 py-2 text-xs font-semibold transition-colors hover:bg-white/10"
                >
                  {project.cta}
                </a>
              </div>
            </div>
            <div className="w-full md:w-64">
              <div className="aspect-video overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-2)]">
                <img
                  src={project.image}
                  alt={project.alt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
