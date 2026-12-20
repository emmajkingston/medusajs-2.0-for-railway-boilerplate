import { Metadata } from "next"

import { BRAND } from "@lib/brand"
import { getStoreName } from "@lib/util/env"
import { PolicyPage, PolicySection } from "@modules/policies/templates"

export const metadata: Metadata = {
  title: `Shipping | ${getStoreName()}`,
  description: "Where we ship, what it costs and how long it takes.",
}

// Substance carried over from the shipping policy on the original
// bocktechnical.com shop. Costs are not repeated here on purpose: checkout
// shows the real ones, so this page cannot drift out of date.
export default function ShippingPage() {
  return (
    <PolicyPage title="Shipping">
      <PolicySection title="Where we ship">
        We ship to the contiguous United States. For Alaska, Hawaii or anywhere
        else, contact James before you order.
      </PolicySection>
      <PolicySection title="What it costs">
        Shipping is by ground. The cost for your order is shown at checkout
        before you pay.
      </PolicySection>
      <PolicySection title="How long it takes">
        Items in stock ship within 3 business days. Items shipped from the
        manufacturer can take up to 6 weeks, depending on availability. If you
        need something sooner, check with James before you order.
      </PolicySection>
      <PolicySection title="Local pickup">
        In the Phoenix area? Call James on {BRAND.phone} to arrange pickup
        instead of shipping.
      </PolicySection>
    </PolicyPage>
  )
}
