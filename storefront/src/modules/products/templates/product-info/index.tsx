import { HttpTypes } from "@medusajs/types"
import { Text } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { parseDescription } from "@lib/util/product-description"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  // Spec lines in the description render in the Specifications tab instead.
  const { prose } = parseDescription(product.description)

  return (
    <div id="product-info">
      <div className="flex flex-col gap-y-3">
        {product.collection && (
          <LocalizedClientLink
            href={`/collections/${product.collection.handle}`}
            className="text-medium text-ui-fg-muted hover:text-ui-fg-subtle"
          >
            {product.collection.title}
          </LocalizedClientLink>
        )}
        {product.subtitle && (
          <span className="eyebrow text-glow-deep">{product.subtitle}</span>
        )}
        <h1
          className="display text-4xl small:text-5xl text-abyss-900"
          data-testid="product-title"
        >
          {product.title}
        </h1>

        <div
          className="flex flex-col gap-3 text-base text-abyss-700 leading-relaxed"
          data-testid="product-description"
        >
          {prose.map((line, i) =>
            line.startsWith("- ") ? (
              <Text key={i} className="pl-4 -indent-3">
                · {line.slice(2)}
              </Text>
            ) : (
              <Text key={i}>{line}</Text>
            )
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductInfo
