import { Metadata } from "next"

import { BRAND } from "@lib/brand"
import { getStoreName } from "@lib/util/env"
import { PolicyPage, PolicySection } from "@modules/policies/templates"

export const metadata: Metadata = {
  title: `Returns | ${getStoreName()}`,
  description: "How to return an item and how refunds work.",
}

// Substance carried over from the returns policy on the original
// bocktechnical.com shop, without its template placeholders.
export default function ReturnsPage() {
  return (
    <PolicyPage title="Returns">
      <PolicySection title="Returning an item">
        You can return an item within 30 days of purchase. It must be unused,
        in the same condition you received it, and in its original packaging,
        with a receipt or proof of purchase. Only regular-priced items can be
        returned; sale items cannot.
      </PolicySection>
      <PolicySection title="Before you send it">
        Call or email James first so he knows it is coming. Please do not send
        anything back to the manufacturer.
      </PolicySection>
      <PolicySection title="Where to send it">
        Bock Technical, 2558 E Big View Dr, Oro Valley, AZ 85755. You pay for
        return shipping, and shipping costs are not refunded. For expensive
        items, use a trackable service or buy shipping insurance: we cannot
        guarantee that a return reaches us.
      </PolicySection>
      <PolicySection title="Refunds">
        Once your return arrives and has been inspected, we email you to say
        whether it is approved. Approved returns are refunded as store credit.
      </PolicySection>
      <PolicySection title="Damaged or defective items">
        If an item arrives damaged or defective, contact James and we will
        replace it with the same item.
      </PolicySection>
      <PolicySection title="Questions">
        Call James on {BRAND.phone} or email {BRAND.email}.
      </PolicySection>
    </PolicyPage>
  )
}
