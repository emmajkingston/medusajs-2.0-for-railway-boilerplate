"use client"

import Accordion from "./accordion"
import { HttpTypes } from "@medusajs/types"
import { parseDescription } from "@lib/util/product-description"

type ProductTabsProps = {
  product: HttpTypes.StoreProduct
}

const ProductTabs = ({ product }: ProductTabsProps) => {
  const tabs = [
    {
      label: "Specifications",
      component: <ProductInfoTab product={product} />,
    },
    {
      label: "Shipping & Returns",
      component: <ShippingInfoTab />,
    },
  ]

  return (
    <div className="w-full">
      <Accordion type="multiple" defaultValue={["Specifications"]}>
        {tabs.map((tab, i) => (
          <Accordion.Item
            key={i}
            title={tab.label}
            headingSize="medium"
            value={tab.label}
          >
            {tab.component}
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  )
}

const ProductInfoTab = ({ product }: ProductTabsProps) => {
  const rows: [string, string | null | undefined][] = [
    ["Brand", product.subtitle],
    ...parseDescription(product.description).specs,
    ["SKU", product.variants?.length === 1 ? product.variants[0].sku : null],
    ["Material", product.material],
    ["Weight", product.weight ? `${product.weight} g` : null],
    [
      "Dimensions",
      product.length && product.width && product.height
        ? `${product.length} x ${product.width} x ${product.height}`
        : null,
    ],
    ["Origin", product.origin_country],
  ]

  return (
    <dl className="py-6 font-mono text-sm divide-y divide-sand-200">
      {rows
        .filter(([, value]) => !!value)
        .map(([label, value], i) => (
          <div key={`${label}-${i}`} className="grid grid-cols-[8rem_1fr] gap-4 py-2">
            <dt className="eyebrow text-abyss-500 pt-0.5">{label}</dt>
            <dd className="text-abyss-900">{value}</dd>
          </div>
        ))}
    </dl>
  )
}

// Most orders drop-ship from the manufacturer, so this promises nothing about
// delivery times or returns that the shop cannot control. Rewrite once the
// real shipping and returns policies exist.
const ShippingInfoTab = () => {
  return (
    <div className="text-sm text-abyss-700 leading-relaxed py-6 flex flex-col gap-4">
      <p>
        Most gear ships directly from the manufacturer, so delivery times
        vary by brand. Call or email for an estimate before you order.
      </p>
      <p>
        In the Phoenix area? Call to arrange local pickup instead of shipping.
      </p>
      <p>
        Questions about returns or warranty: call before sending anything
        back, so we can route it to the right place.
      </p>
    </div>
  )
}

export default ProductTabs
