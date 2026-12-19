import Image from "next/image"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { BRAND } from "@lib/brand"

/**
 * Homepage hero. The photo is a cave shot lit only by the divers' own
 * primaries, which is the product this shop leads with, so the image does
 * the selling and the copy stays short.
 */
export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-abyss-950 text-white">
      <Image
        src="/img/hero.webp"
        alt="Diver lighting a cave passage with a primary light"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center -z-10 opacity-80"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-abyss-950 via-abyss-950/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-abyss-950 to-transparent" />

      <div className="content-container min-h-[70vh] small:min-h-[78vh] flex flex-col justify-end pb-16 small:pb-24 pt-32">
        <span className="eyebrow text-glow mb-6">Tec · Cave · CCR</span>
        <h1 className="display text-5xl small:text-8xl max-w-4xl">
          {BRAND.heroTitle}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-abyss-300 leading-relaxed">
          {BRAND.heroText}
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <LocalizedClientLink href="/store" className="btn-glow">
            Shop the gear
          </LocalizedClientLink>
          <a href={BRAND.phoneHref} className="btn-ghost">
            Ask an instructor
          </a>
        </div>
      </div>
      <div className="depth-rule opacity-40" />
    </section>
  )
}
