import { getCategoriesList } from "@lib/data/categories"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { getStoreName } from "@lib/util/env"
import { BRAND } from "@lib/brand"

// Placeholder pages until the store owner writes their own, see
// src/modules/policies. The UCP checkout links an AI agent to the same four.
const POLICY_LINKS = [
  { href: "/shipping", label: "Shipping" },
  { href: "/returns", label: "Returns" },
  { href: "/terms", label: "Terms of service" },
  { href: "/privacy", label: "Privacy policy" },
]

export default async function Footer() {
  const { product_categories } = await getCategoriesList(0, 12)
  const topLevel = (product_categories || []).filter(
    (c) => !c.parent_category
  )

  return (
    <footer className="bg-abyss-950 text-abyss-300 w-full">
      <div className="depth-rule opacity-40" />
      <div className="content-container flex flex-col w-full">
        <div className="grid grid-cols-1 small:grid-cols-[2fr_1fr_1fr_1fr] gap-12 py-20">
          <div className="flex flex-col gap-4 max-w-sm">
            <LocalizedClientLink
              href="/"
              className="display text-4xl text-white hover:text-glow transition-colors"
            >
              {getStoreName()}
            </LocalizedClientLink>
            <p className="text-sm leading-relaxed">{BRAND.tagline}</p>
            <a
              href={BRAND.phoneHref}
              className="font-mono text-sm text-white hover:text-glow transition-colors"
            >
              {BRAND.phone}
            </a>
            <span className="eyebrow text-abyss-500">{BRAND.location}</span>
          </div>

          {topLevel.length > 0 && (
            <div className="flex flex-col gap-y-3">
              <span className="eyebrow text-white">Gear</span>
              <ul
                className="grid grid-cols-1 gap-2 text-sm"
                data-testid="footer-categories"
              >
                {topLevel.map((c) => (
                  <li key={c.id}>
                    <LocalizedClientLink
                      className="hover:text-glow transition-colors"
                      href={`/categories/${c.handle}`}
                      data-testid="category-link"
                    >
                      {c.name}
                    </LocalizedClientLink>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col gap-y-3">
            <span className="eyebrow text-white">Policies</span>
            <ul
              className="grid grid-cols-1 gap-y-2 text-sm"
              data-testid="footer-policies"
            >
              {POLICY_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <LocalizedClientLink
                    className="hover:text-glow transition-colors"
                    href={href}
                  >
                    {label}
                  </LocalizedClientLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-y-3">
            <span className="eyebrow text-white">Account</span>
            <ul className="grid grid-cols-1 gap-y-2 text-sm">
              <li>
                <LocalizedClientLink className="hover:text-glow" href="/account">
                  Sign in
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink className="hover:text-glow" href="/cart">
                  Cart
                </LocalizedClientLink>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex w-full py-6 border-t border-white/10 justify-between eyebrow text-abyss-500">
          <span>
            © {new Date().getFullYear()} {getStoreName()}
          </span>
          <span>Dive the plan</span>
        </div>
      </div>
    </footer>
  )
}
