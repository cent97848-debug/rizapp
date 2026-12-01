export default function Hero() {
  return (
    <div className="mx-auto w-[min(1080px,100%-48px)] pb-[30px] pt-[120px] text-center md:pt-[150px]">
      <h1 className="mx-auto m-0 max-w-[13ch] text-[clamp(44px,8vw,92px)] font-extrabold leading-[.98] tracking-[-.035em]">
        Dengar dan buat musik dari HP.
      </h1>
      <p className="mx-auto mt-[26px] max-w-[34em] text-[19px] text-mist">
        Rizz.Library berisi aplikasi Android buatan sendiri: pemutar musik bergaya iOS, DAW Melvox untuk menyusun lagu, dan perekam layar untuk membagikan hasilnya.
      </p>
      <div className="mt-[34px] flex flex-col items-center gap-3">
        <a
          href="#apps"
          className="relative inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-[17px] font-bold text-[#05060c] no-underline transition-transform duration-250 ease-spring before:absolute before:inset-x-[8%] before:-bottom-3.5 before:top-[40%] before:-z-10 before:rounded-full before:bg-linear-to-r before:from-cyan before:via-indigo before:to-violet before:opacity-75 before:blur-[10px] before:content-[''] hover:-translate-y-0.5 light:bg-ink light:text-white"
        >
          Lihat aplikasi
        </a>
      </div>
    </div>
  );
}
