import type { ReactNode } from "react";

interface Props {
  id: string;
  title: string;
  lede?: string;
  className?: string;
  children: ReactNode;
}

export default function Section({ id, title, lede, className = "", children }: Props) {
  return (
    <section id={id} className={`mx-auto w-[min(1080px,100%-48px)] pt-20 md:pt-[110px] ${className}`}>
      <h2 className="m-0 mb-3.5 max-w-[16ch] text-[clamp(32px,4.4vw,52px)] font-extrabold leading-[1.05] tracking-[-.03em]">{title}</h2>
      {lede && <p className="mb-[54px] max-w-[36em] text-mist">{lede}</p>}
      {children}
    </section>
  );
}
