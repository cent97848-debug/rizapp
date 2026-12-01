import PixelCard from "@/components/ui/pixel-card";
import { useIsLight } from "@/lib/use-is-light";
import Section from "./Section";

const plans = [
  {
    name: "Melvox V1 Demo",
    price: "Gratis",
    note: "Versi percobaan",
    desc: "Coba Melvox V1 lewat browser untuk mengenal alurnya sebelum membeli versi Pro.",
    variant: "default" as const,
  },
  {
    name: "Melvox V1 Pro",
    price: "Rp70.000",
    note: "Versi lengkap",
    desc: "Melvox V1 versi Pro untuk menyusun lagu tanpa batasan versi demo.",
    variant: "blue" as const,
  },
  {
    name: "Melvox V2",
    price: "Segera",
    note: "Harga belum ditentukan",
    desc: "Versi terbaru Melvox. Harga akan diumumkan setelah rilis.",
    variant: "default" as const,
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
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {plans.map((p) => (
          <PixelCard
            key={p.name}
            variant={p.variant}
            theme={light ? "light" : "dark"}
            glow={0}
            radius={16}
            className="!h-auto !min-h-[300px] !w-full !bg-none !bg-panel !shadow-none focus-visible:!shadow-none"
          >
            <div className="flex h-full w-full flex-col items-start gap-3 p-6 text-left md:p-7">
              <span className="text-sm text-mist">{p.note}</span>
              <h3 className="m-0 text-[22px] tracking-[-.01em] text-ink">{p.name}</h3>
              <p className="m-0 text-[34px] font-extrabold leading-none tracking-[-.03em] text-ink">{p.price}</p>
              <p className="m-0 mt-auto text-[15px] leading-normal text-mist">{p.desc}</p>
            </div>
          </PixelCard>
        ))}
      </div>
    </Section>
  );
}
