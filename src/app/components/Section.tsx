// Shared frame for home-page sections: one width, one heading style, one vertical rhythm.
export default function Section({
  id,
  title,
  aside,
  children,
}: {
  id: string;
  title: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="w-full max-w-6xl mx-auto px-6 md:px-8 py-14 md:py-16">
      <div className="flex items-baseline justify-between gap-4 mb-8">
        <h2 className="text-2xl md:text-[32px] font-semibold tracking-[-0.01em] text-ink">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}
