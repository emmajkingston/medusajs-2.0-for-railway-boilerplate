import { BRAND } from "@lib/brand"

/**
 * The three reasons to buy here rather than from a thousand-product
 * warehouse. Set in the dark band so it reads as a pause between product
 * sections.
 */
export default function Promises() {
  return (
    <section className="bg-abyss-900 text-white">
      <div className="content-container grid grid-cols-1 small:grid-cols-3 gap-px bg-white/10">
        {BRAND.promises.map((p, i) => (
          <div key={p.label} className="bg-abyss-900 py-12 small:px-8 first:small:pl-0">
            <span className="font-mono text-glow text-sm">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="display text-2xl mt-3">{p.label}</h3>
            <p className="text-abyss-300 mt-2 leading-relaxed">
              {i === 0 ? (
                <>
                  {p.text}{" "}
                  <a
                    href={BRAND.phoneHref}
                    className="text-white underline decoration-glow underline-offset-4"
                  >
                    {BRAND.phone}
                  </a>
                </>
              ) : (
                p.text
              )}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
