import Section from "./Section";

const experience = [
  {
    role: "Student in Residence",
    org: "MascotGO",
    where: "Remote, San Francisco Bay Area",
    dates: "Jan 2026 – Sep 2026",
    points: [
      "Built an AI-powered system that gives students climate insights for their destination locations.",
      "Analyzed large user datasets to find behavior trends and inform product strategy.",
      "Tested features, gave UX and user-journey input, and supported outreach to students and educators.",
    ],
  },
  {
    role: "Quantitative Research Intern",
    org: "ThinkNeuro",
    where: "Remote, Seattle",
    dates: "Jun 2025 – Aug 2025",
    points: [
      "Researched brain-computer interface systems with Python (Pandas, NumPy, SciPy), R and MATLAB, drawing on 100+ papers on neural signal processing.",
      "Wrote methodology reports on neural decoding and EEG/MEG preprocessing (MNE-Python) for 2 active BCI projects.",
    ],
  },
];

// A results table: when, which contest, how it went.
const honors = [
  { date: "Nov 2026", contest: "ICPC North America Pacific Northwest Regional", result: "1st place, Washington Division 2, Bronze Medal" },
  { date: "Dec 2025", contest: "Seattle Data AI Hackathon", result: "Third place" },
  { date: "Nov 2025", contest: "ICPC North America Pacific Northwest Regional", result: "8th place, Washington Division 2, Honorable Mention" },
];

export default function AchievementsSection() {
  return (
    <>
      <Section id="experience" title="Experience">
        <ol className="border-b border-line">
          {experience.map((job) => (
            <li key={job.org} className="grid gap-x-8 gap-y-2 py-6 border-t border-line md:grid-cols-[9.5rem_minmax(0,1fr)]">
              <p className="text-sm text-faint tabular-nums">{job.dates}</p>
              <div className="max-w-2xl">
                <h3 className="text-lg font-semibold text-ink">
                  {job.role}, {job.org}
                </h3>
                <p className="mt-1 text-sm text-muted">{job.where}</p>
                <ul className="mt-3 space-y-2 text-[15px] leading-6 text-muted list-disc pl-5 marker:text-faint">
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="honors" title="Honors">
        <table className="w-full text-left text-[15px]">
          <thead className="sr-only">
            <tr>
              <th>Date</th>
              <th>Contest</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {honors.map((h) => (
              <tr key={h.date} className="border-t border-line last:border-b align-top">
                <td className="py-4 pr-4 md:pr-8 w-24 md:w-[11.5rem] text-sm text-faint tabular-nums whitespace-nowrap">{h.date}</td>
                <td className="py-4 md:pr-8 text-ink font-medium">
                  {h.contest}
                  <span className="block md:hidden mt-1 font-normal text-muted">{h.result}</span>
                </td>
                <td className="py-4 text-muted hidden md:table-cell">{h.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>
    </>
  );
}
