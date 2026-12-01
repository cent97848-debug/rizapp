import Section from "./Section";

const items = [
  { h: "Dengar", p: "Music Player IOS memutar musik dengan tampilan bersih dan pilihan tema gelap atau terang." },
  { h: "Buat", p: "Melvox menyediakan track, klip, efek, serta undo dan redo untuk menyusun lagu dari HP." },
  { h: "Bagikan", p: "Screen Recorder merekam layar dan mengeditnya, cocok untuk video proses pembuatan lagu." },
];

export default function Why() {
  return (
    <Section
      id="why"
      title="Dari dengar sampai produksi."
      lede="Semua alur bermusik, dari memutar lagu sampai membagikan hasil karya, bisa dilakukan di Android."
    >
      <div className="grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-10">
        {items.map((i) => (
          <div key={i.h}>
            <h3 className="mb-1.5 mt-0 text-xl">{i.h}</h3>
            <p className="m-0 text-base text-mist">{i.p}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
