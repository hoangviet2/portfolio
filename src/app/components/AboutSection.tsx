import Section from "./Section";

export default function AboutSection() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-8 md:grid-cols-[9.5rem_minmax(0,1fr)] md:gap-x-8">
        <img src="/images/memoji.jpg" alt="Memoji of Viet Hoang" className="w-24 md:w-32 h-auto rounded-2xl" />
        <div className="max-w-2xl space-y-4 text-[17px] leading-7 text-muted">
          <p className="text-ink">
            I&apos;m Viet &ldquo;Ben&rdquo; Hoang, a Computer Science and Systems student at the University of
            Washington, based in Auburn, WA. I build AI products people use, from multi-agent RAG advising tools to
            App Store apps and agent systems on AWS.
          </p>
          <p>
            I&apos;ve researched brain-computer interfaces at ThinkNeuro, built AI features as a Student in Residence
            at MascotGO, and shipped projects at DubHacks, the AWS Breaking Barriers Hackathon, the PayPal AI
            Hackathon and #BuildHybridAI. I compete in ICPC in C++, and my team took the Bronze Medal at the 2026
            Pacific Northwest Regional.
          </p>
          <p>
            Away from the keyboard I play chess. The board at the top of this page is a network I trained on my own
            games, so you can{" "}
            <a href="/chess/" className="text-accent underline-offset-4 hover:underline">
              play against my style
            </a>
            .
          </p>
        </div>
      </div>
    </Section>
  );
}
