import { apps } from "../data/apps";
import { HexagonPattern } from "@/components/ui/hexagon-pattern";
import { useEffect, useState } from "react";
import SpecularButton from "@/components/ui/specular-button";
import FlexCarousel from "@/components/ui/flex-carousel";
import Section from "./Section";

export default function Apps() {
  return (
    <>
      <div className="relative isolate overflow-hidden pb-4">
        <HexagonPattern
        radius={36}
        gap={4}
        className="-z-10 fill-ink/5 stroke-ink/10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_30%,transparent_100%)]"
        />
        <AppsList />
      </div>
      <div className="mx-auto mt-14 h-[380px] w-[min(1080px,100%-48px)] md:mt-20 md:h-[520px]" aria-label="Galeri aplikasi">
        <FlexCarousel
          items={apps.map((a) => ({ src: a.icon, alt: a.name, title: a.name, subtitle: a.label === "Open" ? "Buka di browser" : "Android" }))}
          preset="liquid"
          intro="rise"
          fit="square"
          cardHeight={0.5}
          radius={56}
          gap={20}
          focusOnClick={false}
          captureWheel={false}
        />
      </div>
    </>
  );
}

function useIsLight() {
  const read = () => document.documentElement.getAttribute("data-theme") === "light";
  const [light, setLight] = useState(read);
  useEffect(() => {
    const mo = new MutationObserver(() => setLight(read()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  return light;
}

function AppsList() {
  const light = useIsLight();
  return (
    <Section
      id="apps"
      title="Semua aplikasi."
      lede="Satu pemutar musik, dua DAW, dan satu perekam layar. Klik “Unduh” untuk membuka halaman rilis tiap aplikasi."
    >
      <div className="grid grid-cols-2 gap-x-[18px] md:gap-x-16">
        {apps.map((a) => (
          <div key={a.name} className="grid grid-cols-1 items-start gap-3 border-t border-line py-[22px] md:grid-cols-[52px_1fr] md:gap-5 md:py-[26px]">
            <span className="size-[52px] rounded-[13.5px]">
              <img src={a.icon} alt={a.name} className="block size-full rounded-[inherit]" />
            </span>
            <div className="flex flex-col">
              <h3 className="mb-1 mt-0.5 text-[17px] tracking-[-.01em] md:text-xl">{a.name}</h3>
              <p className="m-0 text-[14.5px] leading-normal text-mist md:text-base">{a.desc}</p>
              <div className="mt-auto flex flex-col gap-2 pt-3 md:mt-3 md:flex-row md:flex-wrap md:pt-0">
                <SpecularButton
                  size="sm"
                  radius={12}
                  textColor="var(--ink)"
                  lineColor={light ? "#2d5bff" : "#ffffff"}
                  baseColor={light ? "#0b0e1a" : "#8c94a8"}
                  tint={light ? "#0b0e1a" : "#ffffff"}
                  tintOpacity={0.05}
                  className="!shadow-none"
                  onClick={() =>
                    a.external
                      ? window.open(a.href, "_blank", "noopener")
                      : window.location.assign(a.href)
                  }
                >
                  {a.label}
                </SpecularButton>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
