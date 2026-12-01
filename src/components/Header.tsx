import { useEffect, useState } from "react";
import CardNav, { type CardNavItem } from "@/components/ui/card-nav";
import { apps } from "../data/apps";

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

const items: CardNavItem[] = [
  {
    label: "Aplikasi",
    description: "Pemutar musik, DAW, dan perekam layar buatan sendiri.",
    links: apps.map((a) => ({ label: a.name, href: a.href })),
  },
  {
    label: "Tentang",
    description: "Kenapa Rizz.Library dibuat.",
    links: [
      { label: "Tentang Rizz.Library", href: "#why" },
      { label: "Semua aplikasi", href: "#apps" },
    ],
  },
  {
    label: "Bantuan",
    description: "Pertanyaan yang sering muncul.",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Kembali ke atas", href: "#top" },
    ],
  },
];

export default function Header() {
  const [theme, toggle] = useTheme();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-[calc(12px+env(safe-area-inset-top,0px))]">
      <CardNav
        className="pointer-events-auto"
        theme={theme}
        maxWidth={760}
        cardHeight={210}
        ariaLabel="Main"
        logoHref="#top"
        logoAlt="Rizz.Library"
        logo={
          <span className="flex h-full items-center gap-2 text-[17px] font-bold tracking-[-0.01em]">
            <img src="/rizz-logo.png" alt="" className="light:invert" />
            Rizz.Library
          </span>
        }
        items={items}
        cta={{
          label: theme === "light" ? "Tema gelap" : "Tema terang",
          onClick: toggle,
        }}
      />
    </header>
  );
}
