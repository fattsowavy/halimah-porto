import { useState } from "react";
import { profile } from "../data/content";

function CopyEmail() {
  const [status, setStatus] = useState("Copy email");

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("Email copied");
    } catch {
      setStatus("Couldn't copy");
    }
    setTimeout(() => setStatus("Copy email"), 2000);
  }

  return (
    <button type="button" onClick={copy} aria-live="polite" className="min-h-12 rounded-full border border-paper/40 px-6 font-medium transition-colors hover:border-paper">
      {status}
    </button>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="overflow-hidden bg-ink text-paper">
      <div className="shell pt-20 md:pt-32">
        <div className="grid gap-14 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-8">
            <h2 className="max-w-[13ch] text-section leading-none font-semibold tracking-[-0.04em]">
              Have a product or a question to work on?
            </h2>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="inline-flex min-h-12 items-center rounded-full bg-design px-6 font-medium text-ink transition-opacity hover:opacity-85">
                Send an email
              </a>
              <CopyEmail />
            </div>
          </div>
          <ul className="md:col-span-3 md:col-start-10">
            {profile.socials.map((s) => (
              <li key={s.label} className="border-b border-paper/20">
                <a href={s.href} className="flex min-h-12 items-center transition-colors hover:text-design">{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-20 text-paper/70">© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</p>
      </div>
      <p
        aria-hidden
        className="mt-6 -mb-[0.2em] bg-linear-to-b from-paper/60 to-paper/0 bg-clip-text text-center font-display text-[15vw] leading-none font-bold tracking-[-0.05em] whitespace-nowrap text-transparent uppercase select-none"
      >
        {profile.lastName}
      </p>
    </footer>
  );
}
