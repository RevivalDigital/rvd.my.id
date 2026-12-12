const services = [
  {
    eyebrow: "Website & Landing Page",
    title: "Company profile dan halaman campaign",
    description:
      "Desain responsif, copy yang jelas, dan performa tinggi untuk meningkatkan kepercayaan dan konversi.",
  },
  {
    eyebrow: "Dashboard & Admin Panel",
    title: "Monitoring data dan operasional bisnis",
    description:
      "Dashboard custom untuk melihat metrik penting, manajemen konten, hingga internal tooling tim Anda.",
  },
  {
    eyebrow: "Integrasi & Automation",
    title: "Koneksikan sistem yang sudah ada",
    description:
      "Integrasi API, sinkronisasi data, dan workflow automation supaya sistem lama dan baru dapat bekerja bersama.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 lg:px-8">
      <div className="mb-12 max-w-3xl">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-accent">Services</p>
        <h2 className="text-3xl font-bold text-balance md:text-4xl">Website development</h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {services.map((service) => (
          <article key={service.eyebrow} className="card card-hover scroll-reveal p-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">{service.eyebrow}</p>
            <h3 className="mb-3 font-semibold text-balance">{service.title}</h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
