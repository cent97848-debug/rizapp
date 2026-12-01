import { Check } from "lucide-react";
import PixelCard from "@/components/ui/pixel-card";
import SpecularButton from "@/components/ui/specular-button";
import { useIsLight } from "@/lib/use-is-light";
import Section from "./Section";

const plans = [
  {
    name: "Melvox V1 Demo",
    price: "Gratis",
    icon: "/icon-melvox-v1.png",
    features: ["Akses lewat browser", "Fitur dasar", "Tanpa biaya"],
    variant: "default" as const,
    href: "https://melvocofficial.vercel.app/",
    external: true,
  },
  {
    name: "Melvox V1 Pro",
    price: "Rp70.000",
    icon: "/icon-melvox-v1.png",
    features: ["Semua fitur V1", "Tanpa batasan demo", "Versi lengkap"],
    variant: "blue" as const,
  },
  {
    name: "Melvox V2",
    price: "Segera",
    icon: "/icon-melvox-v2.png",
    features: ["Track, klip, dan efek", "Tampilan terbaru", "Harga belum ditentukan"],
    variant: "default" as const,
    href: "/preview.html?app=mv2",
  },
];

export default function Pricing() {
  const light = useIsLight();
  return (
    <Section
      id="harga"
      title="Harga."
      lede="Pilih versi Melvox yang sesuai. Demo untuk mencoba, Pro untuk versi lengkap, dan V2 menyusul."
    >
      <div className="grid grid-cols-1 justify-items-center gap-4 md:grid-cols-3">
        {plans.map((p) => (
          <PixelCard
            key={p.name}
            variant={p.variant}
            theme={light ? "light" : "dark"}
            glow={0}
            radius={20}
            className="!bg-none !bg-panel !shadow-none focus-visible:!shadow-none"
          >
            <div className="flex h-full w-full flex-col items-start gap-3 p-6 text-left">
              <img src={p.icon} alt="" className="size-11 rounded-[11px]" />
              <h3 className="m-0 mt-1 text-xl tracking-[-.01em] text-ink">{p.name}</h3>
              <p className="m-0 text-[32px] font-extrabold leading-none tracking-[-.03em] text-ink">{p.price}</p>
              <ul className="m-0 mt-2 flex list-none flex-col gap-2 p-0 text-[14.5px] text-mist">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check size={15} className="shrink-0 text-ink" />
                    {f}
                  </li>
                ))}
              </ul>
              <SpecularButton
                size="md"
                radius={14}
                textColor="var(--ink)"
                lineColor={light ? "#2d5bff" : "#ffffff"}
                baseColor={light ? "#0b0e1a" : "#8c94a8"}
                tint="var(--panel)"
                tintOpacity={1}
                className="mt-auto w-full !shadow-none"
                onClick={() => {
                  if (!p.href) return;
                  if (p.external) window.open(p.href, "_blank", "noopener");
                  else window.location.assign(p.href);
                }}
              >
                Get Started
              </SpecularButton>
            </div>
          </PixelCard>
        ))}
      </div>
    </Section>
  );
}
