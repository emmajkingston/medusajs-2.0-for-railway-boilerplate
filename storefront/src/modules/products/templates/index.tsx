import React, { Suspense } from "react"

import ImageGallery from "@modules/products/components/image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import { notFound } from "next/navigation"
import ProductActionsWrapper from "./product-actions-wrapper"
import { BRAND } from "@lib/brand"
import { HttpTypes } from "@medusajs/types"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  return (
    <>
      <div
        className="content-container grid grid-cols-1 small:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-10 small:gap-16 py-10 small:py-16 relative"
        data-testid="product-container"
      >
        <div className="w-full relative">
          <ImageGallery images={product?.images || []} />
        </div>
        <div className="flex flex-col small:sticky small:top-32 small:self-start w-full gap-y-8">
          <ProductInfo product={product} />
          <Suspense
            fallback={
              <ProductActions
                disabled={true}
                product={product}
                region={region}
              />
            }
          >
            <ProductActionsWrapper id={product.id} region={region} />
          </Suspense>
          <AskInstructor />
          <ProductTabs product={product} />
        </div>
      </div>
      <div
        className="content-container my-16 small:my-32"
        data-testid="related-products-container"
      >
        <Suspense fallback={<SkeletonRelatedProducts />}>
          <RelatedProducts product={product} countryCode={countryCode} />
        </Suspense>
      </div>
    </>
  )
}

/** Every product page offers the one thing a warehouse site cannot. */
const AskInstructor = () => (
  <div className="bg-abyss-900 text-white p-6 flex flex-col gap-2">
    <span className="eyebrow text-glow">Not sure it fits your diving?</span>
    <p className="text-abyss-300 text-sm leading-relaxed">
      Talk it through with an instructor before you buy: burn times, travel
      rules, what pairs with your rig.
    </p>
    <a
      href={BRAND.phoneHref}
      className="font-mono text-white hover:text-glow transition-colors"
    >
      {BRAND.phone}
    </a>
  </div>
)

export default ProductTemplate
