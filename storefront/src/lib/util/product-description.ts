/**
 * Splits a product description written in the admin into prose and a spec
 * sheet. Any line shaped like "Label: value" becomes a spec row; everything
 * else stays prose, so the shop owner edits specs in the description field
 * without needing metadata or custom admin widgets.
 *
 * A line like "Includes:" (nothing after the colon) stays prose, as a lead-in
 * to the list that follows. Lines starting "- " render as list items.
 */
export type ParsedDescription = {
  prose: string[]
  specs: [string, string][]
}

const SPEC_LINE = /^\s*([A-Za-z0-9][^:]{0,30}):\s+(\S.*)$/

export function parseDescription(description?: string | null): ParsedDescription {
  const prose: string[] = []
  const specs: [string, string][] = []

  for (const raw of (description || "").split(/\r?\n/)) {
    const line = raw.trim()
    if (!line || /^specs?$/i.test(line)) {
      continue
    }
    const match = line.match(SPEC_LINE)
    // A URL ("https://...") also has a colon followed by text; keep it prose.
    if (match && !/^https?$/i.test(match[1])) {
      specs.push([match[1].trim(), match[2].trim()])
    } else {
      prose.push(line)
    }
  }

  return { prose, specs }
}
