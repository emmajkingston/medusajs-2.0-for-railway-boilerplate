import { Suspense } from "react"

import { listCategories } from "@lib/data/categories"
import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"
import { getStoreName, isSearchEnabled } from "@lib/util/env"
import { BRAND } from "@lib/brand"

export default async function Nav() {
  const regions = await listRegions().then((regions: StoreRegion[]) => regions)
  const categories = (await listCategories().catch(() => [])) || []
  const topLevel = categories.filter((c) => !c.parent_category_id)

  return (
    <div className="sticky top-0 inset-x-0 z-50 group">
      {/* Utility strip */}
      <div className="hidden small:block bg-abyss-950 text-abyss-300 border-b border-white/10">
        <div className="content-container flex items-center justify-between h-8 eyebrow">
          <span>{BRAND.promises[1].label} · {BRAND.promises[2].label}</span>
          <a
            href={BRAND.phoneHref}
            className="hover:text-glow transition-colors"
          >
            Ask an instructor · {BRAND.phone}
          </a>
        </div>
      </div>

      <header className="relative h-16 mx-auto bg-abyss-900/95 backdrop-blur text-white border-b border-white/10">
        <nav className="content-container flex items-center justify-between w-full h-full">
          <div className="flex items-center h-full gap-x-8">
            <div className="h-full small:hidden text-white">
              <SideMenu regions={regions} />
            </div>
            <LocalizedClientLink
              href="/"
              className="display text-2xl text-white hover:text-glow transition-colors"
              data-testid="nav-store-link"
            >
              {getStoreName()}
            </LocalizedClientLink>
            <ul className="hidden small:flex items-center gap-x-6 h-full">
              {topLevel.map((c) => (
                <li key={c.id} className="h-full flex items-center">
                  <LocalizedClientLink
                    href={`/categories/${c.handle}`}
                    className="font-display font-semibold uppercase tracking-wide text-sm text-abyss-300 hover:text-white h-full flex items-center border-b-2 border-transparent hover:border-glow transition-colors"
                  >
                    {c.name}
                  </LocalizedClientLink>
                </li>
              ))}
              <li className="h-full flex items-center">
                <LocalizedClientLink
                  href="/store"
                  className="font-display font-semibold uppercase tracking-wide text-sm text-abyss-300 hover:text-white h-full flex items-center border-b-2 border-transparent hover:border-glow transition-colors"
                >
                  All gear
                </LocalizedClientLink>
              </li>
            </ul>
          </div>

          <div className="flex items-center gap-x-6 h-full text-sm text-abyss-300">
            <div className="hidden small:flex items-center gap-x-6 h-full">
              {isSearchEnabled() && (
                <LocalizedClientLink
                  className="hover:text-white"
                  href="/search"
                  scroll={false}
                  data-testid="nav-search-link"
                >
                  Search
                </LocalizedClientLink>
              )}
              <LocalizedClientLink
                className="hover:text-white"
                href="/account"
                data-testid="nav-account-link"
              >
                Account
              </LocalizedClientLink>
            </div>
            <div className="text-white">
              <Suspense
                fallback={
                  <LocalizedClientLink
                    className="hover:text-glow flex gap-2"
                    href="/cart"
                    data-testid="nav-cart-link"
                  >
                    Cart (0)
                  </LocalizedClientLink>
                }
              >
                <CartButton />
              </Suspense>
            </div>
          </div>
        </nav>
      </header>
    </div>
  )
}
