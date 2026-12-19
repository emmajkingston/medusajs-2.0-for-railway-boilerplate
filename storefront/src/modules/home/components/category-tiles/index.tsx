import { HttpTypes } from "@medusajs/types"
import Image from "next/image"

import { listCategories } from "@lib/data/categories"
import { getProductsList } from "@lib/data/products"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { CATEGORY_BLURBS } from "@lib/brand"

/**
 * One tile per top-level category, each showing its first product's cut-out
 * on a sand panel. With a dozen products a category grid is the honest way to
 * browse: big tiles, no empty mega menu.
 */
export default async function CategoryTiles({
  countryCode,
}: {
  countryCode: string
}) {
  const categories = ((await listCategories().catch(() => [])) || []).filter(
    (c) => !c.parent_category_id
  )

  if (!categories.length) {
    return null
  }

  const tiles = await Promise.all(
    categories.map(async (category) => {
      const { response } = await getProductsList({
        queryParams: {
          limit: 6,
          category_id: [category.id],
        } as HttpTypes.StoreProductListParams,
        countryCode,
      })
      // Some products have no photo yet, so show the first one that does.
      const product =
        response.products.find((p) => p.thumbnail) || response.products[0]
      return { category, product }
    })
  )

  return (
    <section className="content-container py-16 small:py-24">
      <div className="flex items-end justify-between mb-10">
        <div>
          <span className="eyebrow text-glow-deep">Shop by kit</span>
          <h2 className="display text-4xl small:text-5xl mt-2">The gear</h2>
        </div>
        <LocalizedClientLink
          href="/store"
          className="eyebrow hover:text-glow-deep"
        >
          All gear →
        </LocalizedClientLink>
      </div>
      <ul className="grid grid-cols-1 xsmall:grid-cols-2 small:grid-cols-4 gap-4">
        {tiles.map(({ category, product }, i) => (
          <li key={category.id}>
            <LocalizedClientLink
              href={`/categories/${category.handle}`}
              className="group flex flex-col h-full bg-abyss-900 text-white overflow-hidden"
            >
              <div className="relative aspect-square bg-sand-100">
                {product?.thumbnail && (
                  <Image
                    src={product.thumbnail}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-contain p-8 mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <span className="absolute top-4 left-4 eyebrow text-abyss-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="p-5 flex flex-col gap-1 border-t-2 border-transparent group-hover:border-glow transition-colors">
                <span className="display text-2xl">{category.name}</span>
                <span className="text-sm text-abyss-300">
                  {CATEGORY_BLURBS[category.handle] || category.description}
                </span>
              </div>
            </LocalizedClientLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
