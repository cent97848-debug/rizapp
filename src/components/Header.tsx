import { useEffect, useState } from "react";

type Theme = "light" | "dark";

function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark",
  );
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "light" ? "dark" : "light"))] as const;
}

const links = [
  { href: "#apps", label: "Aplikasi" },
  { href: "#why", label: "Tentang" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const [theme, toggle] = useTheme();
  const icon = "size-4 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]";

  return (
    <header className="absolute inset-x-0 top-0 z-5 flex items-center justify-between px-6 pt-[calc(12px+env(safe-area-inset-top,0px))] text-[15px]">
      <a href="#top" className="flex items-center gap-2.5 text-lg font-bold leading-[1.6] no-underline md:text-xl">
        <img src="/rizz-logo.png" alt="" className="size-[26px] object-contain md:size-[30px] light:invert" />
        Rizz.Library
      </a>
      <div className="flex items-center gap-[18px]">
        <nav aria-label="Main" className="hidden gap-[22px] md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-mist no-underline hover:text-ink">{l.label}</a>
          ))}
        </nav>
        <button
          type="button"
          onClick={toggle}
          aria-label={theme === "light" ? "Ganti ke tema gelap" : "Ganti ke tema terang"}
          className="grid size-[26px] cursor-pointer place-items-center rounded-md border-0 bg-transparent p-0 text-mist transition-colors hover:text-ink"
        >
          {theme === "light" ? (
            <svg className={icon} viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.8 6.8 0 0 0 9.8 9.8z" /></svg>
          ) : (
            <svg className={icon} viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          )}
        </button>
      </div>
    </header>
  );
}
