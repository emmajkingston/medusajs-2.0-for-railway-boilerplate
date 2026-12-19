import { Metadata } from "next"

import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"
import CategoryTiles from "@modules/home/components/category-tiles"
import Promises from "@modules/home/components/promises"
import LatestProducts from "@modules/home/components/latest-products"
import { getCollectionsWithProducts } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"
import { getStoreName } from "@lib/util/env"
import { BRAND } from "@lib/brand"

export const metadata: Metadata = {
  title: getStoreName(),
  description: BRAND.tagline,
}

export default async function Home({
  params,
}: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await params
  const collections = await getCollectionsWithProducts(countryCode)
  const region = await getRegion(countryCode)

  if (!collections || !region) {
    return null
  }

  // Collections drive the featured rails if the store ever adds some; until
  // then the newest products stand in as top sellers.
  const hasFeaturedProducts = collections.some(
    (collection) => collection.products?.length
  )

  return (
    <>
      <Hero />
      <CategoryTiles countryCode={countryCode} />
      <Promises />
      {hasFeaturedProducts ? (
        <ul className="flex flex-col gap-x-6 py-12">
          <FeaturedProducts collections={collections} region={region} />
        </ul>
      ) : (
        <LatestProducts countryCode={countryCode} region={region} />
      )}
    </>
  )
}
