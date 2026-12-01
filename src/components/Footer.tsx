export default function Footer() {
  return (
    <footer className="mt-[140px] border-t border-line pb-[50px] pt-9 text-sm text-mist">
      <div className="mx-auto flex w-[min(1080px,100%-48px)] flex-wrap justify-between gap-4">
        <span className="flex gap-3">
          <a href="#apps" className="no-underline hover:text-ink">Aplikasi</a>
          <a href="#faq" className="no-underline hover:text-ink">FAQ</a>
        </span>
      </div>
    </footer>
  );
}
