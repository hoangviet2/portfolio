import Section from "./Section";

const rows = [
  {
    when: "Sep 2026 – May 2028",
    title: "University of Washington",
    detail: "B.S. Computer Science and Systems, expected May 2028",
    note: "Competitive programmer in C++. ICPC Pacific Northwest Regional 2026: 1st place, Washington Division 2, Bronze Medal.",
  },
];

const leadership = [
  { title: "President, AI Club", detail: "Organized hands-on AI learning opportunities for students." },
  { title: "Founder and director, Gator Hacks", detail: "A student hackathon that brings students and industry professionals together." },
];

export default function EducationSection() {
  return (
    <Section id="education" title="Education and leadership">
      <ul className="border-b border-line">
        {rows.map((r) => (
          <li key={r.title} className="grid gap-x-8 gap-y-2 py-6 border-t border-line md:grid-cols-[9.5rem_minmax(0,1fr)]">
            <p className="text-sm text-faint tabular-nums">{r.when}</p>
            <div className="max-w-2xl">
              <h3 className="text-lg font-semibold text-ink">{r.title}</h3>
              <p className="mt-1 text-sm text-muted">{r.detail}</p>
              <p className="mt-3 text-[15px] leading-6 text-muted">{r.note}</p>
            </div>
          </li>
        ))}
        {leadership.map((l) => (
          <li key={l.title} className="grid gap-x-8 gap-y-2 py-6 border-t border-line md:grid-cols-[9.5rem_minmax(0,1fr)]">
            <p className="text-sm text-faint">Leadership</p>
            <div className="max-w-2xl">
              <h3 className="text-lg font-semibold text-ink">{l.title}</h3>
              <p className="mt-1 text-[15px] leading-6 text-muted">{l.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
