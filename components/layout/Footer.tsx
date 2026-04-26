import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-[color:var(--color-paper-deep)] border-t border-[color:var(--color-clay)]/50">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-20 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <p className="type-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.04]">
            The Kind.
            <br />
            <span className="type-italic">Keep it kind.</span>
          </p>
          <p className="type-body mt-8 max-w-md">
            A roastery and brew room with rooms across Bengaluru. Walk in, sit
            down, stay a while.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="type-caption mb-5 text-[color:var(--color-clay)]">
            Say hello
          </p>
          <a
            href={`mailto:${site.footer.email}`}
            className="type-body-lg block underline-offset-4 hover:underline"
          >
            {site.footer.email}
          </a>
          <div className="mt-6 flex flex-col gap-2">
            {site.footer.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="type-body underline-offset-4 hover:underline"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-4">
          <p className="type-caption mb-5 text-[color:var(--color-clay)]">
            Quick links
          </p>
          <ul className="flex flex-col gap-2">
            {site.footer.quickLinks.map((q) => (
              <li key={q.href}>
                <Link
                  href={q.href}
                  className="type-body underline-offset-4 hover:underline"
                >
                  {q.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[color:var(--color-clay)]/40">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 md:px-10">
          <p className="type-caption text-[color:var(--color-clay)]">
            {site.footer.copyright}
          </p>
          <p className="type-caption text-[color:var(--color-clay)]">
            Bengaluru, IN
          </p>
        </div>
      </div>
    </footer>
  );
}
