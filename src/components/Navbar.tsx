import { useRef } from "react";
import { profile } from "../data/content";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#research", label: "Research" },
  { href: "#about", label: "About" },
];

export function Navbar() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  return (
    <header className="sticky top-0 z-40 pt-3 md:pt-5">
      <div className="shell">
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-3xl items-center justify-between rounded-full border border-line bg-surface/90 py-1.5 pr-1.5 pl-5 backdrop-blur-md"
        >
          <a href="#top" className="flex min-h-11 items-center font-display text-lg font-semibold tracking-tight">
            {profile.firstName} {profile.lastName}
          </a>
          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="rounded-full px-3 py-2 transition-colors hover:bg-paper">
                {l.label}
              </a>
            ))}
            <a href="#contact" className="ml-2 rounded-full bg-ink px-5 py-2 font-medium text-paper transition-opacity hover:opacity-85">
              Contact
            </a>
          </div>
          <button
            type="button"
            onClick={() => menu.current?.showModal()}
            className="min-h-11 rounded-full bg-ink px-5 font-medium text-paper md:hidden"
          >
            Menu
          </button>
        </nav>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink p-5 text-paper"
      >
        <div className="flex h-full flex-col justify-between">
          <button type="button" onClick={close} className="min-h-11 self-end rounded-full bg-paper px-5 font-medium text-ink">
            Close
          </button>
          <div className="flex flex-col gap-2">
            {[...links, { href: "#contact", label: "Contact" }].map((l) => (
              <a key={l.href} href={l.href} onClick={close} className="py-1 font-display text-6xl font-semibold tracking-tight">
                {l.label}
              </a>
            ))}
          </div>
          <a href={`mailto:${profile.email}`} className="py-3">{profile.email}</a>
        </div>
      </dialog>
    </header>
  );
}
