const links = [
  { label: "viet.ben.hoang@gmail.com", href: "mailto:viet.ben.hoang@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vietbenhoang/" },
  { label: "GitHub", href: "https://github.com/hoangviet2" },
  { label: "Résumé (PDF)", href: "/resume.pdf" },
];

// Site footer, shown on every page.
export default function ContactSection() {
  return (
    <footer id="contact" className="w-full max-w-6xl mx-auto px-6 md:px-8 pt-20 pb-12">
      <div className="border-t border-line pt-10 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <h2 className="text-2xl md:text-[32px] font-semibold tracking-[-0.01em] text-ink">Get in touch</h2>
          <p className="mt-3 max-w-md text-muted">
            Email is the fastest way to reach me. I&apos;m also on LinkedIn and GitHub.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                {...(l.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                className="text-accent underline-offset-4 hover:underline"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-12 text-sm text-faint">© {new Date().getFullYear()} Viet Hoang</p>
    </footer>
  );
}
