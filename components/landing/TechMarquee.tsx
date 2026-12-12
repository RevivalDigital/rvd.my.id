const techStack = ["Next.js", "TypeScript", "PocketBase", "Tailwind CSS", "Git", "Vercel"];

function TechList({ hidden }: { hidden: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-12 pr-12" aria-hidden={hidden}>
      {techStack.map((tech) => (
        <li key={tech} className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
          {tech}
        </li>
      ))}
    </ul>
  );
}

export default function TechMarquee() {
  return (
    <div className="overflow-hidden border-y border-[var(--border)] py-5">
      <div className="marquee-track flex w-max">
        <TechList hidden={false} />
        <TechList hidden />
      </div>
    </div>
  );
}
