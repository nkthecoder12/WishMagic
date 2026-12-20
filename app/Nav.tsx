import { Sparkles, Menu, X } from "lucide-react";
import { useRef } from "react";
export function Logo() {
  return (
    <a className="logo" href="/">
      <Sparkles fill="currentColor" />
      Fest<span>Magic</span>
    </a>
  );
}
export function MenuButton({ id }: { id?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="round"
        aria-label="Menu"
        onClick={() => dialog.current?.showModal()}
      >
        <Menu />
      </button>
      <dialog ref={dialog} aria-label="Explore FestMagic">
        <button
          className="close"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <h2>Explore FestMagic</h2>
        <nav className="links">
          {Object.entries({
            "": "Explore all experiences",
            christmas: "Christmas 2026",
            "new-year": "New Year 2027",
            create: "Create a wish",
            "new-year/fortune-wheel": "Spin Your Destiny",
            "experiences/fortune-cookie": "Fortune Cookie",
            templates: "Wish library",
            "greeting-guide": "How to write a greeting",
            faq: "Help & FAQ",
            "christmas-traditions": "Christmas traditions",
            countdown: "Countdown",
            festivals: "Festival calendar",
            about: "About",
            contact: "Contact",
            privacy: "Privacy & cookies",
            terms: "Terms",
          }).map(([href, name]) => (
            <a key={href} href={"/" + href}>
              {name}
            </a>
          ))}
        </nav>
        {id && (
          <button
            onClick={async (e) => {
              const b = e.currentTarget;
              b.setAttribute("aria-live", "polite");
              b.disabled = true;
              try {
                const r = await fetch("/api/report", {
                  method: "POST",
                  body: JSON.stringify({ id }),
                  headers: { "Content-Type": "application/json" },
                });
                if (!r.ok) throw Error();
                b.textContent = "Reported for review";
              } catch {
                b.disabled = false;
                b.textContent = "Retry report";
              }
            }}
          >
            Report this wish
          </button>
        )}
      </dialog>
    </>
  );
}
