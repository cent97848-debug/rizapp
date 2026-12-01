import { faqs } from "../data/apps";
import Section from "./Section";

export default function Faq() {
  return (
    <Section id="faq" title="Pertanyaan" className="max-w-[760px]">
      {faqs.map((f) => (
        <details key={f.q} className="group border-t border-line py-5 last:border-b">
          <summary className="flex cursor-pointer list-none justify-between gap-5 text-[19px] font-bold [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden="true" className="font-normal text-mist transition-transform duration-250 group-open:rotate-45">+</span>
          </summary>
          <p className="m-0 mt-3 max-w-[40em] text-base text-mist">{f.a}</p>
        </details>
      ))}
    </Section>
  );
}
