import { HttpTypes } from "@medusajs/types"

import { getProductsList } from "@lib/data/products"
import InteractiveLink from "@modules/common/components/interactive-link"
import ProductPreview from "@modules/products/components/product-preview"

/**
 * Homepage fallback for stores that have no collections yet.
 *
 * The featured section is driven entirely by collections, but the seed script
 * creates categories only, so a freshly deployed store had a hero and then an
 * empty page. This shows the newest products instead, so the homepage is never
 * blank while the store still has products.
 */
export default async function LatestProducts({
  countryCode,
  region,
}: {
  countryCode: string
  region: HttpTypes.StoreRegion
}) {
  const { response } = await getProductsList({
    queryParams: { limit: 8 },
    countryCode,
  })

  if (!response.products.length) {
    return null
  }

  return (
    <div className="content-container py-16 small:py-24">
      <div className="flex items-end justify-between mb-10">
        <div>
          <span className="eyebrow text-glow-deep">What divers buy</span>
          <h2 className="display text-4xl small:text-5xl mt-2">Top sellers</h2>
        </div>
        <InteractiveLink href="/store">View all</InteractiveLink>
      </div>
      <ul
        className="grid grid-cols-2 small:grid-cols-4 gap-x-4 gap-y-10"
        data-testid="latest-products"
      >
        {response.products.map((product) => (
          <li key={product.id}>
            <ProductPreview product={product} region={region} isFeatured />
          </li>
        ))}
      </ul>
    </div>
  )
}
