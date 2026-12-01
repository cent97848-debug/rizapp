import { HeroVideoDialog } from "@/components/ui/hero-video-dialog"

export default function Demo() {
  return (
    <section
      id="demo"
      aria-label="Video demo"
      className="mx-auto w-[min(1080px,100%-48px)] pt-16 md:pt-24"
    >
      <HeroVideoDialog
        className="block [&>button]:block [&>button]:w-full"
        animationStyle="from-center"
        videoSrc="/preview-terang.mp4"
        thumbnailSrc="/preview-terang-poster.jpg"
        thumbnailAlt="Preview aplikasi Rizz.Library"
      />
    </section>
  )
}
