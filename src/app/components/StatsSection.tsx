const stats = [
  { figure: "100+", label: "students advised by Gator Guide" },
  { figure: "78%", label: "lower recommendation latency in Gator Guide, 700–900 ms to 150 ms" },
  { figure: "1st", label: "in Washington Division 2 at the ICPC Pacific Northwest Regional 2026" },
];

export default function StatsSection() {
  return (
    <section aria-label="Highlights" className="w-full max-w-6xl mx-auto px-6 md:px-8">
      <dl className="grid gap-8 md:grid-cols-3 border-t border-line pt-8">
        {stats.map((s) => (
          <div key={s.figure}>
            <dt className="sr-only">{s.label}</dt>
            <dd className="text-[32px] leading-none font-semibold tabular-nums text-ink">{s.figure}</dd>
            <dd className="mt-3 max-w-[18rem] text-sm leading-5 text-muted">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
