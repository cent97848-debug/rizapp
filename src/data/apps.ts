export interface AppItem {
  name: string;
  desc: string;
  icon: string;
  href: string;
  label: string;
  external?: boolean;
}

export const apps: AppItem[] = [
  {
    name: "Music Player IOS",
    desc: "Pemutar musik bergaya iOS dengan tema gelap dan terang.",
    icon: "/icon-music-player.svg",
    href: "/preview-music-player.html#release",
    label: "Unduh",
  },
  {
    name: "Screen Recorder",
    desc: "Rekam layar HP, lalu edit dengan zoom, bingkai, efek, dan teks.",
    icon: "/icon-screen-recorder.png",
    href: "/preview.html?app=rec",
    label: "Unduh",
  },
  {
    name: "Melvox V2",
    desc: "DAW Android untuk menyusun lagu dengan track, klip, dan efek. Versi terbaru.",
    icon: "/icon-melvox-v2.png",
    href: "/preview.html?app=mv2",
    label: "Unduh",
  },
  {
    name: "Melvox V1",
    desc: "DAW Android versi awal dengan track, klip, dan kontrol putar. Bisa dibuka lewat browser.",
    icon: "/icon-melvox-v1.png",
    href: "https://melvocofficial.vercel.app/",
    label: "Open",
    external: true,
  },
];

export const faqs = [
  { q: "Apa itu DAW?", a: "DAW (Digital Audio Workstation) adalah aplikasi untuk menyusun, merekam, dan mengedit musik. Melvox V1 dan Melvox V2 adalah DAW untuk Android." },
  { q: "Apa beda Melvox V1 dan V2?", a: "V1 adalah versi awal dan bisa dibuka lewat browser. V2 adalah versi terbaru dengan tampilan track dan efek yang lebih rapi, dan akan segera tersedia." },
  { q: "Di mana saya bisa mengunduh aplikasinya?", a: "Klik “Unduh” pada aplikasi yang kamu mau, lalu unduh filenya dari bagian Release di halaman preview-nya. Music Player IOS berupa file ZIP berisi APK: ekstrak dulu, lalu pasang dan izinkan pemasangan dari sumber lain jika diminta. Aplikasi lainnya menyusul." },
  { q: "Aplikasi ini untuk perangkat apa?", a: "Semua aplikasi di sini dibuat untuk HP Android." },
  { q: "Bagaimana cara memberi masukan?", a: "Hubungi saya lewat kontak yang tertera di halaman ini. Setiap masukan sangat membantu." },
];
